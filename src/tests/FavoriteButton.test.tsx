import { render, screen } from "@testing-library/react";

import FavoriteButton from "../components/FavoriteButton";

test("renders active state, count, and pending disabled state", () => {
  render(<FavoriteButton favoritesCount={29} active pending />);

  const button = screen.getByRole("button", { name: /favorite post/i });
  expect(button).toHaveClass("btn-primary");
  expect(button).toBeDisabled();
  expect(screen.getByText("(29)")).toBeInTheDocument();
});

test("marks unauthenticated state on the button", () => {
  render(<FavoriteButton favoritesCount={3} unauthenticated />);

  expect(screen.getByRole("button", { name: /favorite post/i })).toHaveAttribute("data-unauthenticated", "true");
});
