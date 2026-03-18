import { api } from '@/lib/api-client';
import type { VenueActivity } from '../types';

export function getVenueActivity(id: number) {
  return api.get<never, VenueActivity>(`/venue-activities/${id}`);
}
