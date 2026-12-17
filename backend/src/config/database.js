import mongoose from "mongoose";

// Two independent Mongoose connections ensure admin_db and client_db remain strictly isolated.
export const adminConn = mongoose.createConnection();
export const clientConn = mongoose.createConnection();

export const connectAdminDb = async (uri = process.env.MONGO_URI_ADMIN) => {
  if (!uri) throw new Error("MONGO_URI_ADMIN is not defined");
  await adminConn.openUri(uri);
  console.log(`[db] admin DB connected: ${adminConn.name}`);
};

export const connectClientDb = async (uri = process.env.MONGO_URI_CLIENT) => {
  if (!uri) throw new Error("MONGO_URI_CLIENT is not defined");
  await clientConn.openUri(uri);
  console.log(`[db] client DB connected: ${clientConn.name}`);
};

export const connectDatabases = async (mongoConfig) => {
  await Promise.all([
    connectAdminDb(mongoConfig?.adminUri),
    connectClientDb(mongoConfig?.clientUri),
  ]);
};

export const closeDatabases = async () => {
  await Promise.allSettled([adminConn.close(), clientConn.close()]);
};
