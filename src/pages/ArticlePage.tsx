import { useEffect, useState } from "react";
import { Link, useHistory, useLocation, useParams } from "react-router-dom";

import Avatar from "../components/Avatar";
import ErrorMessage from "../components/ErrorMessage";
import FavoriteButton from "../components/FavoriteButton";
import FollowButton from "../components/FollowButton";
import Header from "../components/Header";
import LoadingMessage from "../components/LoadingMessage";
import { useAuth } from "../context/AuthContext";
import { useFavoriteArticle } from "../mutations/useFavoriteArticle";
import { useFollowProfile } from "../mutations/useFollowProfile";
import { useUnfavoriteArticle } from "../mutations/useUnfavoriteArticle";
import { useUnfollowProfile } from "../mutations/useUnfollowProfile";
import { useArticleQuery } from "../queries/useArticleQuery";
import { useProfileQuery } from "../queries/useProfileQuery";
import { Article } from "../types/article";
import { formatArticleDate } from "../utils/date";
import { isSameUser } from "../utils/users";

interface ArticleRouteParams {
  slug: string;
}

export default function ArticlePage() {
  const history = useHistory();
  const location = useLocation();
  const { slug } = useParams<ArticleRouteParams>();

  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);

  const { isAuthenticated, user } = useAuth();
  const { data, error, isError, isLoading } = useArticleQuery(slug);
  const authorUsername = data?.article.author.username || "";
  const { data: authorProfile } = useProfileQuery(authorUsername);
  const favoriteArticle = useFavoriteArticle();
  const unfavoriteArticle = useUnfavoriteArticle();
  const followProfile = useFollowProfile();
  const unfollowProfile = useUnfollowProfile();

  useEffect(() => {
    if (!data?.article) {
      setCurrentArticle(null);
      return;
    }

    setCurrentArticle(currentValue => {
      const nextArticle = data.article;
      const baseArticle =
        currentValue && currentValue.slug === nextArticle.slug
          ? {
              ...nextArticle,
              ...currentValue,
              author: {
                ...nextArticle.author,
                ...currentValue.author,
              },
            }
          : nextArticle;

      if (!authorProfile) {
        return baseArticle;
      }

      const mergedAuthor = {
        ...baseArticle.author,
        ...authorProfile,
      };

      if (
        currentValue &&
        currentValue.slug === baseArticle.slug &&
        currentValue.author.following === mergedAuthor.following &&
        currentValue.author.followersCount === mergedAuthor.followersCount &&
        currentValue.favorited === baseArticle.favorited &&
        currentValue.favoritesCount === baseArticle.favoritesCount
      ) {
        return currentValue;
      }

      return {
        ...baseArticle,
        author: mergedAuthor,
      };
    });
  }, [authorProfile, data]);

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="article-page post-page">
          <div className="container page">
            <LoadingMessage message="Loading article..." />
          </div>
        </div>
      </>
    );
  }

  if (isError || !data) {
    return (
      <>
        <Header />
        <div className="article-page post-page">
          <div className="container page">
            <ErrorMessage message={error instanceof Error ? error.message : "Unable to load article."} />
          </div>
        </div>
      </>
    );
  }

  if (!currentArticle) {
    return (
      <>
        <Header />
        <div className="article-page post-page">
          <div className="container page">
            <ErrorMessage message="Unable to render article." />
          </div>
        </div>
      </>
    );
  }

  const article = currentArticle;
  const isOwnArticle = isSameUser(user?.username, article.author.username);

  async function handleFavoriteClick() {
    if (!isAuthenticated) {
      history.push("/login", { from: { pathname: location.pathname } });
      return;
    }

    const mutation = article.favorited ? unfavoriteArticle : favoriteArticle;
    const response = await mutation.mutateAsync(article.slug);
    setCurrentArticle(response.article);
  }

  async function handleFollowClick() {
    if (!isAuthenticated) {
      history.push("/login", { from: { pathname: location.pathname } });
      return;
    }

    const mutation = article.author.following ? unfollowProfile : followProfile;
    const profile = await mutation.mutateAsync(article.author.username);
    setCurrentArticle(currentValue =>
      currentValue
        ? {
            ...currentValue,
            author: {
              ...currentValue.author,
              ...profile,
            },
          }
        : currentValue
    );
  }

  const isFavoritePending = favoriteArticle.isLoading || unfavoriteArticle.isLoading;
  const isFollowPending = followProfile.isLoading || unfollowProfile.isLoading;

  return (
    <>
      <Header />
      <div className="article-page post-page">
        <div className="banner">
          <div className="container">
            <h1>{article.title}</h1>

            <div className="article-meta post-meta">
              <Link to={`/profile/${article.author.username}`}>
                <Avatar src={article.author.image} alt={article.author.username} />
              </Link>
              <div className="info">
                <Link to={`/profile/${article.author.username}`} className="author">
                  {article.author.username}
                </Link>
                <span className="date">{formatArticleDate(article.createdAt)}</span>
              </div>
              {!isOwnArticle ? (
                <>
                  <FollowButton
                    authorName={article.author.username}
                    active={article.author.following}
                    followersCount={article.author.followersCount}
                    pending={isFollowPending}
                    unauthenticated={!isAuthenticated}
                    onClick={handleFollowClick}
                  />
                  &nbsp;&nbsp;
                </>
              ) : null}
              <FavoriteButton
                favoritesCount={article.favoritesCount}
                active={article.favorited}
                pending={isFavoritePending}
                unauthenticated={!isAuthenticated}
                onClick={handleFavoriteClick}
              />
            </div>
          </div>
        </div>

        <div className="container page">
          <div className="row article-content post-content">
            <div className="col-md-12">
              {article.body.split(/\n+/).map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <hr />

          <div className="article-actions post-actions">
            <div className="article-meta post-meta">
              <Link to={`/profile/${article.author.username}`}>
                <Avatar src={article.author.image} alt={article.author.username} />
              </Link>
              <div className="info">
                <Link to={`/profile/${article.author.username}`} className="author">
                  {article.author.username}
                </Link>
                <span className="date">{formatArticleDate(article.createdAt)}</span>
              </div>
              {!isOwnArticle ? (
                <>
                  <FollowButton
                    authorName={article.author.username}
                    active={article.author.following}
                    followersCount={article.author.followersCount}
                    pending={isFollowPending}
                    unauthenticated={!isAuthenticated}
                    onClick={handleFollowClick}
                  />
                  &nbsp;
                </>
              ) : null}
              <FavoriteButton
                favoritesCount={article.favoritesCount}
                active={article.favorited}
                pending={isFavoritePending}
                unauthenticated={!isAuthenticated}
                onClick={handleFavoriteClick}
              />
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
