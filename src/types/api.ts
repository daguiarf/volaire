export type ApiState = 'idle' | 'loading' | 'success' | 'error';

export interface ApiErrorShape {
  message: string;
  code?: string;
  details?: unknown;
}