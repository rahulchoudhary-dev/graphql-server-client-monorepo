"use client";

import { useMutation } from "@apollo/client";
import {
  SIGNUP_MUTATION,
  SIGNIN_MUTATION,
} from "@/graphql/mutations/auth.mutations";

export const useSignup = () => {
  return useMutation(SIGNUP_MUTATION);
};

export const useSignin = () => {
  return useMutation(SIGNIN_MUTATION);
};
