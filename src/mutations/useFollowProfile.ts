import { useMutation } from "@tanstack/react-query";

import { followProfile } from "../api/profiles";

export function useFollowProfile() {
  return useMutation({
    mutationFn: (username: string) => followProfile(username),
  });
}
