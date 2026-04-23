import { api } from '@/lib/api-client';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/types';
import type { Base } from '../types';

export function getBases(params?: PaginationParams) {
  return api.get<never, ApiResponse<PaginatedResponse<Base>>>('admin/list/base', { params });
}
