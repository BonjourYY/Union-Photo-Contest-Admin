import { api } from "@/lib/api-client";
import type { ApiResponse } from "@/types";

export function reviewWork(params?: {
  c: string;
  m: string;
  id: string;
  status: "-1" | "1";
}) {
  return api.post<never, ApiResponse<any>>("2026/ghsy_2026/index.php", {
    params,
  });
}
