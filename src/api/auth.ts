import { apiClient } from "./client";
import { LoginCredentials, User, UserResponse } from "../types/user";

export async function loginUser(credentials: LoginCredentials): Promise<User> {
  const response = await apiClient.post<UserResponse>("/users/login", {
    user: credentials,
  });

  return response.data.user;
}

export async function getCurrentUser(): Promise<User> {
  const response = await apiClient.get<UserResponse>("/user");
  return response.data.user;
}
