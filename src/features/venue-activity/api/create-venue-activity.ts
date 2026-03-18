import { api } from '@/lib/api-client';
import type { VenueActivity, CreateVenueActivityInput } from '../types';

export function createVenueActivity(data: CreateVenueActivityInput) {
  return api.post<never, VenueActivity>('admin/store/venue/activity', data);
}
