import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "../lib/api";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};

export const useSignup = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};
