import { useMutation, useQueryClient } from "@tanstack/react-query";

import { favoriteArticle } from "../api/articles";
import { articleQueryKeys } from "../queries/useArticleQuery";
import { articlesQueryKeys } from "../queries/useArticlesQuery";

export function useFavoriteArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (slug: string) => favoriteArticle(slug),
    onSuccess: ({ article }) => {
      queryClient.setQueryData(articleQueryKeys.detail(article.slug), { article });
      queryClient.invalidateQueries({ queryKey: articlesQueryKeys.all });
    },
  });
}
