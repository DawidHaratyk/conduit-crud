import { useEffect, useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";

import { useFavoriteArticle } from "../mutations/useFavoriteArticle";
import { useUnfavoriteArticle } from "../mutations/useUnfavoriteArticle";
import { Article } from "../types/article";
import { formatArticleDate } from "../utils/date";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
import FavoriteButton from "./FavoriteButton";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const history = useHistory();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const [currentArticle, setCurrentArticle] = useState(article);

  const favoriteArticle = useFavoriteArticle();
  const unfavoriteArticle = useUnfavoriteArticle();

  useEffect(() => {
    setCurrentArticle(article);
  }, [article]);

  async function handleFavoriteClick() {
    if (!isAuthenticated) {
      history.push("/login", { from: { pathname: location.pathname } });
      return;
    }

    const mutation = currentArticle.favorited ? unfavoriteArticle : favoriteArticle;
    const response = await mutation.mutateAsync(currentArticle.slug);
    setCurrentArticle(response.article);
  }

  const isPending = favoriteArticle.isPending || unfavoriteArticle.isPending;

  return (
    <div className="article-preview post-preview">
      <div className="article-meta post-meta">
        <Link to={`/profile/${currentArticle.author.username}`}>
          <Avatar src={currentArticle.author.image} alt={currentArticle.author.username} />
        </Link>
        <div className="info">
          <Link to={`/profile/${currentArticle.author.username}`} className="author">
            {currentArticle.author.username}
          </Link>
          <span className="date">{formatArticleDate(currentArticle.createdAt)}</span>
        </div>
        <FavoriteButton
          favoritesCount={currentArticle.favoritesCount}
          active={currentArticle.favorited}
          className="pull-xs-right"
          pending={isPending}
          unauthenticated={!isAuthenticated}
          onClick={handleFavoriteClick}
        />
      </div>

      <Link to={`/${currentArticle.slug}`} className="preview-link">
        <h1>{currentArticle.title}</h1>
        <p>{currentArticle.description}</p>
        <span>Read more...</span>
      </Link>
    </div>
  );
}
