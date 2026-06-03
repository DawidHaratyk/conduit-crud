import { fireEvent, render, screen } from "@testing-library/react";

import Avatar from "../components/Avatar";

test("renders the local placeholder when image source is missing", () => {
  render(<Avatar src={null} alt="Bob" />);

  expect(screen.getByAltText("Bob")).toHaveAttribute("src", "/avatar-placeholder.svg");
});

test("falls back to the local placeholder when image loading fails", () => {
  render(<Avatar src="https://example.com/broken.png" alt="Bob" />);

  const image = screen.getByAltText("Bob");

  fireEvent.error(image);

  expect(image).toHaveAttribute("src", "/avatar-placeholder.svg");
});
