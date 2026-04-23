import { api } from '@/lib/api-client';
import type { Base, UpdateBaseInput } from '../types';

export function updateBase(data: UpdateBaseInput) {
  return api.post<never, Base>(`admin/update/base`, data);
}
