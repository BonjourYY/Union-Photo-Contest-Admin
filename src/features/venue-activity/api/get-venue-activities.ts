import { api } from '@/lib/api-client';
import type { ApiResponse, PaginatedResponse, PaginationParams } from '@/types';
import type { VenueActivity } from '../types';

export function getVenueActivities(params?: PaginationParams) {
  return api.get<never, ApiResponse<PaginatedResponse<VenueActivity>>>('admin/list/venue/activity', { params });
}
