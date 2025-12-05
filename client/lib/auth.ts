"use client";

import { User } from "@/types/user";
import Cookies from "js-cookie";

const USER_KEY = "app_user";
const TOKEN_KEY = "app_token";

// Save user + token in cookies
export const saveAuthData = (user: User, token: string) => {
  if (user) {
    Cookies.set(USER_KEY, JSON.stringify(user), { expires: 7 });
  }
  if (token) {
    Cookies.set(TOKEN_KEY, token, { expires: 7 });
  }
};


// Get user
export const getUser = () => {
  const user = Cookies.get(USER_KEY);
  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch (e) {
    console.error("Failed to parse user cookie:", e);
    return null;
  }
};

// Get token
export const getToken = () => Cookies.get(TOKEN_KEY) || null;

// Check login
export const isLoggedIn = () => !!Cookies.get(TOKEN_KEY);

// Logout
export const logout = () => {
  Cookies.remove(USER_KEY);
  Cookies.remove(TOKEN_KEY);
};
