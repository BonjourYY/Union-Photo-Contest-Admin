import { api } from '@/lib/api-client';

export function deleteVenueActivity(id: number) {
  return api.delete<never, void>(`/venue-activities/${id}`);
}
