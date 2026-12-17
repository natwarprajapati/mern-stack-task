import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.model.js";
import { User } from "../models/User.model.js";
import { HttpError } from "../utils/HttpError.js";
import { escapeRegex } from "../utils/regex.js";
import {
  emitUserCreated,
  emitUserUpdated,
  emitUserDeleted,
  emitUserPasswordChanged,
} from "../sockets/socketServer.js";

const SALT_ROUNDS = 10;

const ensureEmailNotAdmin = async (email) => {
  if (!email) return;
  const normalizedEmail = String(email).trim().toLowerCase();
  const isAdminEmail = await Admin.exists({ email: normalizedEmail });
  if (isAdminEmail) {
    throw new HttpError(
      409,
      "This email belongs to an administrator account and cannot be used for a client user"
    );
  }
};

export const listUsers = async (search) => {
  const query = String(search || "").trim();
  let filter = {};
  if (query) {
    const rx = new RegExp(escapeRegex(query), "i");
    filter = {
      $or: [{ name: rx }, { city: rx }, { email: rx }, { mobile: rx }],
    };
  }
  return User.find(filter).sort({ createdAt: -1 });
};

export const createUser = async (payload) => {
  await ensureEmailNotAdmin(payload.email);

  const { password, ...rest } = payload;
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ ...rest, passwordHash });

  emitUserCreated(user);
  return user;
};

export const updateUser = async (id, payload) => {
  const user = await User.findById(id);
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  if (payload.email) {
    await ensureEmailNotAdmin(payload.email);
  }

  const { password, ...fields } = payload;
  Object.assign(user, fields);
  const passwordChanged = Boolean(password);
  if (passwordChanged) {
    user.passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  }
  await user.save();

  emitUserUpdated(user, { notifyUser: !passwordChanged });
  if (passwordChanged) {
    emitUserPasswordChanged(user._id);
  }
  return user;
};

export const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  emitUserDeleted(user._id);
  return user._id;
};

// Atomically adds (sums) delta to user's existing amount via $inc.
export const addUserAmount = async (id, delta) => {
  const filter = { _id: id };
  if (delta < 0) {
    filter.amount = { $gte: -delta };
  }

  const user = await User.findOneAndUpdate(
    filter,
    { $inc: { amount: delta } },
    { returnDocument: "after" }
  );

  if (!user) {
    const exists = await User.exists({ _id: id });
    if (!exists) {
      throw new HttpError(404, "User not found");
    }
    throw new HttpError(400, "Insufficient balance: amount cannot go below 0");
  }

  emitUserUpdated(user);
  return user;
};
