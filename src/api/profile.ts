import type { EducationItem, ExperienceItem } from "@/types/profile";
import { apiJson } from "./http";
import type { ProfileMeResponse } from "@/types/profile";

export async function fetchProfileMe(): Promise<ProfileMeResponse> {
  return apiJson<ProfileMeResponse>("/api/profile/me");
}

export type ProfilePayload = {
  headline?: string | null;
  summary?: string | null;
  experience?: ExperienceItem[];
  education?: EducationItem[];
  skills?: string[];
};

export async function createProfile(body: ProfilePayload) {
  return apiJson<{ profile: unknown }>("/api/profile", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function updateProfile(body: ProfilePayload) {
  return apiJson<{ profile: unknown }>("/api/profile", {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function regenerateProfilePrefill() {
  return apiJson<{ profile: unknown }>("/api/profile/regenerate-prefill", {
    method: "POST",
    body: "{}",
  });
}
