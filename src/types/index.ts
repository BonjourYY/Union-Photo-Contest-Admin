// 通用 API 响应体
export interface ApiResponse<T = any> {
  code: number;
  data: T;
  message: string;
}

// 分页链接
export interface PaginationLink {
  url?: string;
  label: string;
  active: boolean;
}

// 分页响应体
export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: string;
  total: number;
  path: string;
}

// 分页查询参数
export interface PaginationParams {
  page?: number;
  per_page?: number;
}
