import { useQuery } from "@tanstack/react-query";

import { getArticle } from "../api/articles";

export const articleQueryKeys = {
  all: ["article"] as const,
  detail: (slug: string) => ["article", slug] as const,
};

export function useArticleQuery(slug: string) {
  return useQuery({
    queryKey: articleQueryKeys.detail(slug),
    queryFn: () => getArticle(slug),
    enabled: Boolean(slug),
  });
}
