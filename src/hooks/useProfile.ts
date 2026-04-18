import { useQuery } from "@tanstack/react-query";
import { fetchProfileMe } from "@/api/profile";

export function useProfile() {
  return useQuery({
    queryKey: ["profile", "me"],
    queryFn: fetchProfileMe,
    retry: false,
  });
}
