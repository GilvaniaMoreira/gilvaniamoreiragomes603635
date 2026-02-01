export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  total: number;
  pageCount: number;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}
