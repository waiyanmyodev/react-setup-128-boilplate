import type { ApiError } from "~/types/api";

export type QueryError = ApiError;

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
