import { useEffect, useState } from "react";
import { Link, useHistory, useLocation, useParams } from "react-router-dom";

import Avatar from "../components/Avatar";
import ErrorMessage from "../components/ErrorMessage";
import FollowButton from "../components/FollowButton";
import Header from "../components/Header";
import LoadingMessage from "../components/LoadingMessage";
import ProfileArticleList from "../components/ProfileArticleList";
import { useAuth } from "../context/AuthContext";
import { useFollowProfile } from "../mutations/useFollowProfile";
import { useUnfollowProfile } from "../mutations/useUnfollowProfile";
import { useProfileQuery } from "../queries/useProfileQuery";
import { Profile } from "../types/profile";
import { isSameUser } from "../utils/users";

interface ProfileRouteParams {
  username: string;
}

export default function ProfilePage() {
  const history = useHistory();
  const location = useLocation();
  const { username = "" } = useParams<ProfileRouteParams>();

  const [currentProfile, setCurrentProfile] = useState<Profile | null>(null);

  const { isAuthenticated, user } = useAuth();
  const { data, error, isError, isLoading } = useProfileQuery(username);
  const followProfile = useFollowProfile();
  const unfollowProfile = useUnfollowProfile();

  useEffect(() => {
    setCurrentProfile(data || null);
  }, [data]);

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="profile-page">
          <div className="container page">
            <LoadingMessage message="Loading profile..." />
          </div>
        </div>
      </>
    );
  }

  if (isError || !data) {
    return (
      <>
        <Header />
        <div className="profile-page">
          <div className="container page">
            <ErrorMessage message={error instanceof Error ? error.message : "Unable to load profile."} />
          </div>
        </div>
      </>
    );
  }

  if (!currentProfile) {
    return (
      <>
        <Header />
        <div className="profile-page">
          <div className="container page">
            <ErrorMessage message="Unable to render profile." />
          </div>
        </div>
      </>
    );
  }

  const profile = currentProfile;
  const isOwnProfile = isSameUser(user?.username, profile.username);

  async function handleFollowClick() {
    if (!isAuthenticated) {
      history.push("/login", { from: { pathname: location.pathname } });
      return;
    }

    const mutation = profile.following ? unfollowProfile : followProfile;
    const nextProfile = await mutation.mutateAsync(profile.username);
    setCurrentProfile(nextProfile);
  }

  const isFollowPending = followProfile.isLoading || unfollowProfile.isLoading;

  return (
    <>
      <Header />
      <div className="profile-page">
        <div className="user-info">
          <div className="container">
            <div className="row">
              <div className="col-xs-12 col-md-12">
                <Avatar src={profile.image} alt={profile.username} className="user-img" />
                <h4>{profile.username}</h4>
                <p>{profile.bio || "This author has not added a bio yet."}</p>
                {!isOwnProfile ? (
                  <FollowButton
                    authorName={profile.username}
                    active={profile.following}
                    className="action-btn"
                    followersCount={profile.followersCount}
                    pending={isFollowPending}
                    unauthenticated={!isAuthenticated}
                    onClick={handleFollowClick}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-xs-12 col-md-12">
              <div className="articles-toggle posts-toggle">
                <ul className="nav nav-pills outline-active">
                  <li className="nav-item">
                    <Link to={`/profile/${profile.username}`} className="nav-link active">
                      My Articles
                    </Link>
                  </li>
                  <li className="nav-item">
                    <span className="nav-link disabled">Favorited Articles</span>
                  </li>
                </ul>
              </div>

              <ProfileArticleList username={profile.username} />
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="container">
          <a href="/#" className="logo-font">
            conduit
          </a>
          <span className="attribution">
            An interactive learning project from <a href="https://thinkster.io">Thinkster</a>. Code &amp; design
            licensed under MIT.
          </span>
        </div>
      </footer>
    </>
  );
}
