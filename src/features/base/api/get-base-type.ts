import { api } from '@/lib/api-client';
import type { ApiResponse } from '@/types';

export function getBaseType() {
  return api.get<never, ApiResponse<{ id: number, name: string }[]>>('admin/baseType');
}