// import bcrypt from "bcryptjs";

// export const hashApiKey = async (key) => {
//   const salt = await bcrypt.genSalt(10);
//   const hashed = await bcrypt.hash(key, salt);
//   return hashed;
// };

// utils/generateKey.js
import crypto from "crypto";
import bcrypt from "bcryptjs";

export const generateAndHashApiKey = async () => {
  const rawKey = "pk_" + crypto.randomBytes(24).toString("hex");

  const salt = await bcrypt.genSalt(10);
  const hashedKey = await bcrypt.hash(rawKey, salt);

  return { rawKey, hashedKey };
};
