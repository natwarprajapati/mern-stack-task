// Usage: npm run seed:admin
// Creates or updates the default admin account in admin_db.
import "dotenv/config";

import bcrypt from "bcryptjs";
import { loadEnvConfig } from "../config/env.js";
import { closeDatabases, connectAdminDb } from "../config/database.js";
import { Admin } from "../models/Admin.model.js";

const seedAdmin = async () => {
  const config = loadEnvConfig();
  const { name, email, password } = config.seedAdmin;

  await connectAdminDb(config.mongo.adminUri);
  const passwordHash = await bcrypt.hash(password, 10);

  await Admin.findOneAndUpdate(
    { email },
    { name, email, passwordHash },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  console.log(`Admin ready -> email: ${email} | password: ${password}`);
  await closeDatabases();
};

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
