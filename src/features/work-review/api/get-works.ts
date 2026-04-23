import { api } from "@/lib/api-client";
import type { ApiResponse, PaginatedResponse } from "@/types";
import type { Work } from "../types";

export function getWorks(params?: { c: string; page: string; limit: string }) {
  return api.get<never, ApiResponse<PaginatedResponse<Work>>>(
    "2026/ghsy_2026/index.php",
    { params },
  );
}
