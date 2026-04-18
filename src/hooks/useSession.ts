import { useQuery } from "@tanstack/react-query";
import { fetchAuthMe } from "@/api/auth";

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: fetchAuthMe,
    staleTime: 60_000,
  });
}
