import { useMutation, useQueryClient } from "@tanstack/react-query";

import { unfollowProfile } from "../api/profiles";
import { articleQueryKeys } from "../queries/useArticleQuery";
import { articlesQueryKeys } from "../queries/useArticlesQuery";
import { profileQueryKeys } from "../queries/useProfileQuery";

export function useUnfollowProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (username: string) => unfollowProfile(username),
    onSuccess: (profile) => {
      queryClient.setQueryData(profileQueryKeys.detail(profile.username), profile);
      queryClient.invalidateQueries({ queryKey: articleQueryKeys.all });
      queryClient.invalidateQueries({ queryKey: articlesQueryKeys.all });
    },
  });
}
