import { useMutation } from "@tanstack/react-query";

import { favoriteArticle } from "../api/articles";

export function useFavoriteArticle() {
  return useMutation({
    mutationFn: (slug: string) => favoriteArticle(slug),
  });
}
