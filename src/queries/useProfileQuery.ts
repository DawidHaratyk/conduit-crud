import { useQuery } from "@tanstack/react-query";

import { getProfile } from "../api/profiles";

export const profileQueryKeys = {
  all: ["profile"] as const,
  detail: (username: string) => ["profile", username] as const,
};

export function useProfileQuery(username: string) {
  return useQuery({
    queryKey: profileQueryKeys.detail(username),
    queryFn: () => getProfile(username),
    enabled: Boolean(username),
  });
}
