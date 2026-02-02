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

export interface FotoDto {
  id: number;
  nome: string;
  contentType: string;
  url: string;
}