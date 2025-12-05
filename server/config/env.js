import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 4000;
export const NODE_ENV = process.env.NODE_ENV || "development";

export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

export const BCRYPT_SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

export const APP_NAME = process.env.APP_NAME || "GraphQL Backend";
export const LOG_LEVEL = process.env.LOG_LEVEL || "info";
