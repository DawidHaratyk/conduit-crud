import { useMutation } from "@tanstack/react-query";

import { useAuth } from "../context/AuthContext";
import { LoginCredentials } from "../types/user";

export function useLogin() {
  const { login } = useAuth();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
  });
}
