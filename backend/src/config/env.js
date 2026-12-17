const REQUIRED_ENV_VARS = [
  "MONGO_URI_ADMIN",
  "MONGO_URI_CLIENT",
  "ADMIN_JWT_SECRET",
  "CLIENT_JWT_SECRET",
];

export const validateEnv = () => {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")} (copy .env.example to .env)`,
    );
  }

  if (process.env.ADMIN_JWT_SECRET === process.env.CLIENT_JWT_SECRET) {
    throw new Error(
      "ADMIN_JWT_SECRET and CLIENT_JWT_SECRET must be different values",
    );
  }
};

export const loadEnvConfig = () => {
  validateEnv();

  return Object.freeze({
    port: Number(process.env.PORT) || 5000,
    nodeEnv: process.env.NODE_ENV || "development",
    mongo: Object.freeze({
      adminUri: process.env.MONGO_URI_ADMIN,
      clientUri: process.env.MONGO_URI_CLIENT,
    }),
    jwt: Object.freeze({
      adminSecret: process.env.ADMIN_JWT_SECRET,
      clientSecret: process.env.CLIENT_JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }),
    adminResetOtp: String(process.env.ADMIN_RESET_OTP || "123456").trim(),
    corsOrigins: [process.env.ADMIN_ORIGIN, process.env.CLIENT_ORIGIN].filter(
      Boolean,
    ),
    seedAdmin: Object.freeze({
      name: process.env.SEED_ADMIN_NAME || "Admin",
      email: (process.env.SEED_ADMIN_EMAIL || "").toLowerCase(),
      password: process.env.SEED_ADMIN_PASSWORD || "",
    }),
  });
};
