// 通用 API 响应体
export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

// 分页链接
export interface PaginationLink {
  url?: string
  label: string
  active: boolean
}

// 分页响应体
export interface PaginatedResponse<T> {
  current_page: number
  data: T[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: PaginationLink[]
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number
  total: number
}

// 分页查询参数
export interface PaginationParams {
  page?: number
  per_page?: number
}
