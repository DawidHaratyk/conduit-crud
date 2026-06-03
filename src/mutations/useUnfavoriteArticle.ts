import { useMutation } from "@tanstack/react-query";

import { unfavoriteArticle } from "../api/articles";

export function useUnfavoriteArticle() {
  return useMutation({
    mutationFn: (slug: string) => unfavoriteArticle(slug),
  });
}
