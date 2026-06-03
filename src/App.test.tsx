import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClientProvider } from "@tanstack/react-query";

import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { appQueryClient } from "./utils/queryClient";

function renderApp() {
  appQueryClient.clear();

  return render(
    <QueryClientProvider client={appQueryClient}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </QueryClientProvider>
  );
}

test("renders conduit link", () => {
  renderApp();
  const linkElement = screen.getAllByText(/conduit/i)[0];
  expect(linkElement).toBeInTheDocument();
});
