import { apiUrl } from "@/lib/apiBase";
import { apiJson } from "./http";

export type AuthMeResponse = { authenticated: boolean; userId?: string };

export async function fetchAuthMe(): Promise<AuthMeResponse> {
  const res = await fetch(apiUrl("/auth/me"), { credentials: "include" });
  if (res.status === 401) {
    return { authenticated: false };
  }
  if (!res.ok) {
    throw new Error(`Auth check failed: ${res.status}`);
  }
  return res.json() as Promise<AuthMeResponse>;
}

export async function logout(): Promise<void> {
  await apiJson<{ ok: boolean }>("/auth/logout", { method: "POST" });
}

export function linkedInAuthUrl(): string {
  return "/auth/linkedin";
}
