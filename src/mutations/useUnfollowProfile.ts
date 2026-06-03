import { useMutation } from "@tanstack/react-query";

import { unfollowProfile } from "../api/profiles";

export function useUnfollowProfile() {
  return useMutation({
    mutationFn: (username: string) => unfollowProfile(username),
  });
}
