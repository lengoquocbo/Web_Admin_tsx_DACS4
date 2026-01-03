export interface User {
  userId: string;
  userName: string;
  email: string;
  role?: string;
  isLocked: boolean;
}

export interface GetUsersResponse {
  isSuccess: boolean;
  total: number;
  data: User[];
}

export interface ApiResponse<T = unknown> {
  isSuccess: boolean;
  errorMessage?: string;
  data?: T;
}