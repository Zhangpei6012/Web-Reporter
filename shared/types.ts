export interface Report {
  id: number;
  title: string;
  htmlPath: string;
  videoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReportCreate {
  title: string;
  videoUrl?: string;
  htmlContent: string;
}

export interface ReportUpdate {
  title?: string;
  videoUrl?: string;
  htmlContent?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
}

export interface AuthUser {
  id: number;
  username: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}