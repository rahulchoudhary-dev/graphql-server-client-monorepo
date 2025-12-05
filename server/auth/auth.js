import jwt from "jsonwebtoken";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";
console.log("JWT_SECRET", JWT_SECRET, JWT_EXPIRES_IN);
export function generateToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

export function authMiddleware(req) {
  const authHeader = req.headers.authorization || "";

  if (!authHeader.startsWith("Bearer ")) return { user: null };

  try {
    const token = authHeader.split(" ")[1];
    const user = jwt.verify(token, SECRET);
    return { user };
  } catch (err) {
    return { user: null };
  }
}

export function requireRole(user, role) {
  if (!user || user.role !== role) {
    throw new Error("Unauthorized: insufficient permissions");
  }
}
