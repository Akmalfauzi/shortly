export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface ShortenUrlRequest {
  url: string;
}

export interface ShortenUrlResponse {
  id: string;
  originalUrl: string;
  shortCode: string;
  clickCount: number;
  createdAt: string;
  updatedAt: string;
  fullShortUrl: string;
}
