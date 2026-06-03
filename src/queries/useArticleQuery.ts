import { useQuery } from "@tanstack/react-query";

import { getArticle } from "../api/articles";

export function useArticleQuery(slug: string) {
  return useQuery({
    queryKey: ["article", slug],
    queryFn: () => getArticle(slug),
    enabled: Boolean(slug),
  });
}
