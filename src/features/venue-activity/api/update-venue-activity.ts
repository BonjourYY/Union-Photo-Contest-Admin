import { api } from '@/lib/api-client';
import type { VenueActivity, UpdateVenueActivityInput } from '../types';

export function updateVenueActivity(data: UpdateVenueActivityInput) {
  return api.post<never, VenueActivity>(`admin/update/venue/activity`, data);
}
