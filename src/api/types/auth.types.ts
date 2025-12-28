export interface User {
  userId: string;
  userName: string;
  email: string;
  role?: string;
}

export interface LoginResponse {
  isSuccess: boolean;
  errorMessage?: string;
  token: string;
  userId: string;
  userName: string;
  email: string;
}