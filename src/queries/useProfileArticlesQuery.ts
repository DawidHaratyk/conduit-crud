import { useQuery } from "@tanstack/react-query";

import { getArticles } from "../api/articles";
import { ArticleListParams, ArticlesResponse } from "../types/article";

export const PROFILE_ARTICLE_PAGE_SIZE = 10;

export const profileArticlesQueryKeys = {
  all: ["articles", "author"] as const,
  list: (username: string, params: ArticleListParams) => ["articles", "author", username, params] as const,
};

export function useProfileArticlesQuery(username: string, params: ArticleListParams = {}) {
  const normalizedParams = {
    limit: params.limit ?? PROFILE_ARTICLE_PAGE_SIZE,
    offset: params.offset ?? 0,
    author: username,
  };

  return useQuery<ArticlesResponse>({
    queryKey: profileArticlesQueryKeys.list(username, normalizedParams),
    queryFn: () => getArticles(normalizedParams),
    enabled: Boolean(username),
    keepPreviousData: true,
  });
}
