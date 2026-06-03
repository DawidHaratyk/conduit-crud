import { useState } from "react";

import { ARTICLE_PAGE_SIZE, useArticlesQuery } from "../queries/useArticlesQuery";
import ArticleCard from "./ArticleCard";
import ErrorMessage from "./ErrorMessage";
import LoadingMessage from "./LoadingMessage";

export default function ArticleList() {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ARTICLE_PAGE_SIZE;
  const { data, error, isError, isLoading, isFetching } = useArticlesQuery({
    limit: ARTICLE_PAGE_SIZE,
    offset,
  });

  const pageCount = data ? Math.ceil(data.articlesCount / ARTICLE_PAGE_SIZE) : 0;

  return (
    <>
      <div className="feed-toggle">
        <ul className="nav nav-pills outline-active">
          <li className="nav-item">
            <span className="nav-link disabled">Your Feed</span>
          </li>
          <li className="nav-item">
            <span className="nav-link active">Global Feed</span>
          </li>
        </ul>
      </div>

      {isLoading ? <LoadingMessage message="Loading articles..." /> : null}
      {isError ? <ErrorMessage message={error instanceof Error ? error.message : "Unable to load articles."} /> : null}
      {!isLoading && !isError && data?.articles.length === 0 ? (
        <LoadingMessage message="No articles are here... yet." />
      ) : null}
      {!isLoading && !isError ? data?.articles.map((article) => <ArticleCard key={article.slug} article={article} />) : null}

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
