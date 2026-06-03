import { useState } from "react";

import { PROFILE_ARTICLE_PAGE_SIZE, useProfileArticlesQuery } from "../queries/useProfileArticlesQuery";
import ArticleCard from "./ArticleCard";
import ErrorMessage from "./ErrorMessage";
import LoadingMessage from "./LoadingMessage";

interface ProfileArticleListProps {
  username: string;
}

export default function ProfileArticleList({ username }: ProfileArticleListProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * PROFILE_ARTICLE_PAGE_SIZE;
  const { data, error, isError, isFetching, isLoading } = useProfileArticlesQuery(username, {
    limit: PROFILE_ARTICLE_PAGE_SIZE,
    offset,
  });

  const pageCount = data ? Math.ceil(data.articlesCount / PROFILE_ARTICLE_PAGE_SIZE) : 0;

  if (isLoading) {
    return <LoadingMessage message="Loading articles..." />;
  }

  if (isError) {
    return <ErrorMessage message={error instanceof Error ? error.message : "Unable to load articles."} />;
  }

  if (!data || data.articles.length === 0) {
    return <LoadingMessage message="This author has not published any articles yet." />;
  }

  return (
    <>
      {data.articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}

      {pageCount > 1 ? (
        <ul className="pagination">
          {Array.from({ length: pageCount }, (_, index) => (
            <li key={index} className={`page-item ${index === currentPage ? "active" : ""}`}>
              <button
                className="page-link"
                type="button"
                onClick={() => setCurrentPage(index)}
                disabled={isFetching && index === currentPage}
              >
                {index + 1}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
