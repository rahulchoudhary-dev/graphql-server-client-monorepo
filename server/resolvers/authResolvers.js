import bcrypt from "bcrypt";
import { users } from "../db/users.js";
import { generateToken } from "../auth/auth.js";
import { BCRYPT_SALT_ROUNDS } from "../config/env.js";

export const authResolvers = {
  Query: {
    me: (_, __, { user }) => {
      return user || null;
    },
  },

  Mutation: {
    signup: async (_, { input }) => {
      const { name, email, password, role } = input;

      const exists = users.find((u) => u.email === email);
      if (exists) throw new Error("Email already exists");

      const hashed = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

      const newUser = {
        id: String(users.length + 1),
        name,
        email,
        password: hashed,
        role: role || "USER",
      };

      users.push(newUser);

      const token = generateToken(newUser);

      return {
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      };
    },

    signin: async (_, { input }) => {
      const { email, password } = input;

      const user = users.find((u) => u.email === email);
      if (!user) throw new Error("Invalid email or password");

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error("Invalid email or password");

      const token = generateToken(user);

      return {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      };
    },
  },
};
