import axios, { AxiosError } from "axios";

import { ApiErrorPayload } from "../types/user";

type TokenProvider = () => string | null;

let tokenProvider: TokenProvider | null = null;

const defaultApiBaseUrl =
  window.location.hostname === "localhost" && window.location.port !== "3000"
    ? "http://localhost:3000/api"
    : "/api";

export const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || defaultApiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

export function setAuthTokenProvider(provider: TokenProvider | null): void {
  tokenProvider = provider;
}

apiClient.interceptors.request.use((config) => {
  const token = tokenProvider?.();

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Token ${token}`;
  }

  return config;
});

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return "Something went wrong. Please try again.";
  }

  const axiosError = error as AxiosError<ApiErrorPayload>;

  if (axiosError.response?.status === 401) {
    return "Please sign in to continue.";
  }

  const errors = axiosError.response?.data?.errors;

  if (errors) {
    return Object.entries(errors)
      .map(([field, messages]) => {
        const message = Array.isArray(messages) ? messages.join(", ") : messages;
        return `${field} ${message}`;
      })
      .join("; ");
  }

  if (axiosError.message) {
    return axiosError.message;
  }

  return "Something went wrong. Please try again.";
}
