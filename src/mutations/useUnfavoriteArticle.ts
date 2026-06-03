import { useMutation, useQueryClient } from "@tanstack/react-query";

import { unfavoriteArticle } from "../api/articles";
import { articleQueryKeys } from "../queries/useArticleQuery";
import { articlesQueryKeys } from "../queries/useArticlesQuery";

export function useUnfavoriteArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slug: string) => unfavoriteArticle(slug),
    onSuccess: ({ article }) => {
      queryClient.setQueryData(articleQueryKeys.detail(article.slug), { article });
      queryClient.invalidateQueries({ queryKey: articlesQueryKeys.all });
    },
  });
}
