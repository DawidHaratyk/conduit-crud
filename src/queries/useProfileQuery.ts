import { useQuery } from "@tanstack/react-query";

import { getProfile } from "../api/profiles";

export function useProfileQuery(username: string) {
  return useQuery({
    queryKey: ["profile", username],
    queryFn: () => getProfile(username),
    enabled: Boolean(username),
  });
}
