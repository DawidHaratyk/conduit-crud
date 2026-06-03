import { apiClient } from "./client";
import { Profile, ProfileResponse } from "../types/profile";

export async function getProfile(username: string): Promise<Profile> {
  const response = await apiClient.get<ProfileResponse>(`/profiles/${username}`);
  return response.data.profile;
}

export async function followProfile(username: string): Promise<Profile> {
  const response = await apiClient.post<ProfileResponse>(`/profiles/${username}/follow`);
  return response.data.profile;
}

export async function unfollowProfile(username: string): Promise<Profile> {
  const response = await apiClient.delete<ProfileResponse>(`/profiles/${username}/follow`);
  return response.data.profile;
}
