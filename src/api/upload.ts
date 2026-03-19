import { api } from '@/lib/api-client';
import type { ApiResponse } from '@/types';

export function uploadFile(data: { file: File }) {
  return api.postForm<ApiResponse<{ url: string }>>('admin/upload', data);
}
