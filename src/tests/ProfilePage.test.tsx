import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route } from "react-router-dom";

import ProfilePage from "../pages/ProfilePage";
import { Profile } from "../types/profile";

const mockAuthState = {
  isAuthenticated: true,
  user: {
    username: "jake",
  },
};

const mockProfileQueryState = {
  data: null as Profile | null,
  error: null as unknown,
  isError: false,
  isLoading: false,
};

jest.mock("../context/AuthContext", () => ({
  useAuth: () => mockAuthState,
}));

jest.mock("../queries/useProfileQuery", () => ({
  useProfileQuery: () => mockProfileQueryState,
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

jest.mock("../components/ProfileArticleList", () => <div>Profile articles</div>);

beforeEach(() => {
  mockAuthState.isAuthenticated = true;
  mockAuthState.user = {
    username: "jake",
  };
  mockProfileQueryState.data = {
    username: "jake",
    bio: "Bio",
    image: null,
    following: false,
    followersCount: 42,
  };
  mockProfileQueryState.error = null;
  mockProfileQueryState.isError = false;
  mockProfileQueryState.isLoading = false;
});

function renderProfilePage() {
  return render(
    <MemoryRouter initialEntries={["/profile/jake"]}>
      <Route path="/profile/:username">
        <ProfilePage />
      </Route>
    </MemoryRouter>
  );
}

test("does not render a follow button on the current user's own profile", () => {
  renderProfilePage();

  expect(screen.queryByRole("button", { name: /follow jake/i })).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /unfollow jake/i })).not.toBeInTheDocument();
});

test("does not render a follow button when usernames differ only by casing or whitespace", () => {
  mockAuthState.user = {
    username: " Jake ",
  };

  renderProfilePage();

  expect(screen.queryByRole("button", { name: /follow jake/i })).not.toBeInTheDocument();
});
