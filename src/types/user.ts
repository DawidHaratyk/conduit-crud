export interface User {
  email: string;
  token: string;
  username: string;
  bio: string | null;
  image: string | null;
}

export interface UserResponse {
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Session {
  token: string;
  user: User;
}

export interface ApiErrorPayload {
  errors?: Record<string, string[] | string>;
}
