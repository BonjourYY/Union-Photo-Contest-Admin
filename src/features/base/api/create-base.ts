import { api } from '@/lib/api-client';
import type { Base, CreateBaseInput } from '../types';

export function createBase(data: CreateBaseInput) {
  return api.post<never, Base>('admin/store/base', data);
}
