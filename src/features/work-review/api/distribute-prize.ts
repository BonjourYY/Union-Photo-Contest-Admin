import { api } from "@/lib/api-client";
import type { ApiResponse } from "@/types";

export function distributePrize(params?: {
  c: string;
  m: string;
  id: string;
  amount: "5" | "10";
}) {
  return api.post<never, ApiResponse<any>>("2026/ghsy_2026/index.php", {
    params,
  });
}
