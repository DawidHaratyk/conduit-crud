import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route } from "react-router-dom";

import ArticlePage from "../pages/ArticlePage";
import { ArticleResponse } from "../types/article";
import { Profile } from "../types/profile";

const mockAuthState = {
  isAuthenticated: true,
  user: {
    username: "mary",
  },
};

const mockArticleQueryState = {
  data: null as ArticleResponse | null,
  error: null as unknown,
  isError: false,
  isLoading: false,
};

const mockProfileQueryState = {
  data: null as Profile | null,
};

jest.mock("../context/AuthContext", () => ({
  useAuth: () => mockAuthState,
}));

jest.mock("../queries/useArticleQuery", () => ({
  useArticleQuery: () => mockArticleQueryState,
}));

jest.mock("../queries/useProfileQuery", () => ({
  useProfileQuery: () => mockProfileQueryState,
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

jest.mock("../mutations/useFollowProfile", () => ({
  useFollowProfile: () => ({
    isLoading: false,
    mutateAsync: jest.fn(),
  }),
}));

jest.mock("../mutations/useUnfollowProfile", () => ({
  useUnfollowProfile: () => ({
    isLoading: false,
    mutateAsync: jest.fn(),
  }),
}));

beforeEach(() => {
  mockAuthState.isAuthenticated = true;
  mockAuthState.user = {
    username: "mary",
  };
  mockArticleQueryState.data = {
    article: {
      slug: "my-article",
      title: "My article",
      description: "Description",
      body: "Paragraph one",
      tagList: [],
      createdAt: "2026-06-03T12:00:00.000Z",
      updatedAt: "2026-06-03T12:00:00.000Z",
      favorited: false,
      favoritesCount: 12,
      author: {
        username: "jake",
        bio: "Bio",
        image: null,
        following: false,
      },
    },
  };
  mockArticleQueryState.error = null;
  mockArticleQueryState.isError = false;
  mockArticleQueryState.isLoading = false;
  mockProfileQueryState.data = {
    username: "jake",
    bio: "Bio",
    image: null,
    following: false,
    followersCount: 42,
  };
});

function renderArticlePage() {
  return render(
    <MemoryRouter initialEntries={["/my-article"]}>
      <Route path="/:slug">
        <ArticlePage />
      </Route>
    </MemoryRouter>
  );
}

test("renders author follower count from the profile query on the article page", () => {
  renderArticlePage();

  expect(screen.getAllByText("(42)")).toHaveLength(2);
});

test("does not render follow buttons on the current user's own article", () => {
  mockAuthState.user = {
    username: "jake",
  };

  renderArticlePage();

  expect(screen.queryByRole("button", { name: /follow jake/i })).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /unfollow jake/i })).not.toBeInTheDocument();
});
