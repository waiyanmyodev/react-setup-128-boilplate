export interface ApiError {
  status: number;
  message: string;
}

export interface ApiEnvelope<T> {
  data: T;
}
