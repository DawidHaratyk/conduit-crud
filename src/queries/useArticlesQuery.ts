import { useQuery } from "@tanstack/react-query";

import { getArticles } from "../api/articles";
import { ArticleListParams, ArticlesResponse } from "../types/article";

export const ARTICLE_PAGE_SIZE = 10;

export const articlesQueryKeys = {
  all: ["articles"] as const,
  list: (params: ArticleListParams) => ["articles", params] as const,
};

export function useArticlesQuery(params: ArticleListParams = {}) {
  const normalizedParams = {
    limit: params.limit ?? ARTICLE_PAGE_SIZE,
    offset: params.offset ?? 0,
    author: params.author,
    favorited: params.favorited,
  };

  return useQuery<ArticlesResponse>({
    queryKey: articlesQueryKeys.list(normalizedParams),
    queryFn: () => getArticles(normalizedParams),
    keepPreviousData: true,
  });
}
