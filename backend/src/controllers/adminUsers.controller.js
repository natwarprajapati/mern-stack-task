import { asyncHandler } from "../utils/asyncHandler.js";
import {
  addUserAmount,
  createUser,
  deleteUser,
  listUsers,
  updateUser,
} from "../services/userManagement.service.js";

export const list = asyncHandler(async (req, res) => {
  const users = await listUsers(req.query.search);
  res.json({ users });
});

export const create = asyncHandler(async (req, res) => {
  const user = await createUser(req.body);
  res.status(201).json({ user });
});

export const update = asyncHandler(async (req, res) => {
  const user = await updateUser(req.params.id, req.body);
  res.json({ user });
});

export const remove = asyncHandler(async (req, res) => {
  const deletedId = await deleteUser(req.params.id);
  res.json({ message: "User deleted", _id: deletedId });
});

export const addAmount = asyncHandler(async (req, res) => {
  const user = await addUserAmount(req.params.id, req.body.amount);
  res.json({ user });
});
