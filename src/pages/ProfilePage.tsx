import { Link, useParams } from "react-router-dom";

import Avatar from "../components/Avatar";
import ErrorMessage from "../components/ErrorMessage";
import FollowButton from "../components/FollowButton";
import Header from "../components/Header";
import LoadingMessage from "../components/LoadingMessage";
import ProfileArticleList from "../components/ProfileArticleList";
import { useAuth } from "../context/AuthContext";
import { useProfileQuery } from "../queries/useProfileQuery";

interface ProfileRouteParams {
  username: string;
}

export default function ProfilePage() {
  const { username = "" } = useParams<ProfileRouteParams>();
  const { isAuthenticated } = useAuth();
  const { data, error, isError, isLoading } = useProfileQuery(username);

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

  return (
    <>
      <Header />
      <div className="profile-page">
        <div className="user-info">
          <div className="container">
            <div className="row">
              <div className="col-xs-12 col-md-10 offset-md-1">
                <Avatar src={data.image} alt={data.username} className="user-img" />
                <h4>{data.username}</h4>
                <p>{data.bio || "This author has not added a bio yet."}</p>
                <FollowButton
                  authorName={data.username}
                  active={data.following}
                  followersCount={data.followersCount}
                  unauthenticated={!isAuthenticated}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-xs-12 col-md-10 offset-md-1">
              <div className="articles-toggle">
                <ul className="nav nav-pills outline-active">
                  <li className="nav-item">
                    <Link to={`/profile/${data.username}`} className="nav-link active">
                      My Articles
                    </Link>
                  </li>
                  <li className="nav-item">
                    <span className="nav-link disabled">Favorited Articles</span>
                  </li>
                </ul>
              </div>

              <ProfileArticleList username={data.username} />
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
