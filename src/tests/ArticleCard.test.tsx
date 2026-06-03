import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import ArticleCard from "../components/ArticleCard";
import { Article } from "../types/article";

jest.mock("../context/AuthContext", () => ({
  useAuth: () => ({
    isAuthenticated: false,
  }),
}));

jest.mock("../mutations/useFavoriteArticle", () => ({
  useFavoriteArticle: () => ({
    isLoading: false,
    mutateAsync: jest.fn(),
  }),
}));

jest.mock("../mutations/useUnfavoriteArticle", () => ({
  useUnfavoriteArticle: () => ({
    isLoading: false,
    mutateAsync: jest.fn(),
  }),
}));

const article: Article = {
  slug: "how-to-build-webapps-that-scale",
  title: "How to build webapps that scale",
  description: "This is the description for the post.",
  body: "Body",
  tagList: [],
  createdAt: "2026-06-03T12:00:00.000Z",
  updatedAt: "2026-06-03T12:00:00.000Z",
  favorited: false,
  favoritesCount: 29,
  author: {
    username: "ericsimmons",
    bio: "Bio",
    image: null,
    following: false,
  },
};

test("renders article metadata and navigation links", () => {
  render(
    <MemoryRouter>
      <ArticleCard article={article} />
    </MemoryRouter>
  );

  expect(screen.getByText(article.title)).toBeInTheDocument();
  expect(screen.getByText(article.description)).toBeInTheDocument();
  expect(screen.getByText("ericsimmons")).toHaveAttribute("href", "/profile/ericsimmons");
  expect(screen.getByText("Read more...").closest("a")).toHaveAttribute(
    "href",
    "/how-to-build-webapps-that-scale"
  );
  expect(screen.getByText(/29/)).toBeInTheDocument();
});
