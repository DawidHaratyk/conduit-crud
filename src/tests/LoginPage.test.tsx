import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import LoginPage from "../pages/LoginPage";

const mockLoginState = {
  error: null as unknown,
  isPending: false,
};
const mockMutateAsync = jest.fn();

jest.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    isAuthenticated: false,
  }),
}));

jest.mock("../mutations/useLogin", () => ({
  useLogin: () => ({
    error: mockLoginState.error,
    isLoading: mockLoginState.isPending,
    mutateAsync: mockMutateAsync,
  }),
}));

beforeEach(() => {
  mockLoginState.error = null;
  mockLoginState.isPending = false;
  mockMutateAsync.mockReset();
});

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>
  );
}

test("submits email and password credentials", async () => {
  mockMutateAsync.mockResolvedValueOnce(undefined);
  renderLoginPage();

  await userEvent.type(screen.getByPlaceholderText("Email"), "alice@example.com");
  await userEvent.type(screen.getByPlaceholderText("Password"), "I_<3-R0ber7");
  await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

  await waitFor(() => {
    expect(mockMutateAsync).toHaveBeenCalledWith({
      email: "alice@example.com",
      password: "I_<3-R0ber7",
    });
  });
});

test("disables the submit button while login is pending", () => {
  mockLoginState.isPending = true;
  renderLoginPage();

  expect(screen.getByRole("button", { name: "Sign in" })).toBeDisabled();
});

test("renders an error message when login fails", () => {
  mockLoginState.error = new Error("boom");
  renderLoginPage();

  expect(screen.getByText("Something went wrong. Please try again.")).toBeInTheDocument();
});
