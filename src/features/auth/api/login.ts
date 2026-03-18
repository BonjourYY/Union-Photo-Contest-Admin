import { api } from '@/lib/api-client';

export function login(data: { username: string; password: string }) {
  return api.post('admin/login', data);
}
