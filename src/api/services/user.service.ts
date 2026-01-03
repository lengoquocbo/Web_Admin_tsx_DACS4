import apiClient from '../config/axios.config';
import type { GetUsersResponse, ApiResponse } from '../types/user.types';

export class UserService {
  // Get all users
  static async getAllUsers(): Promise<GetUsersResponse> {
    const response = await apiClient.get<GetUsersResponse>('/account/admin/users');
    return response.data;
  }

  // Lock user
  static async lockUser(userId: string): Promise<ApiResponse> {
    const response = await apiClient.put<ApiResponse>(`/account/lock-user/${userId}`);
    return response.data;
  }

  // Unlock user
  static async unlockUser(userId: string): Promise<ApiResponse> {
    const response = await apiClient.put<ApiResponse>(`/account/unlock-user/${userId}`);
    return response.data;
  }

  // Delete user (nếu có API)
  static async deleteUser(userId: string): Promise<ApiResponse> {
    const response = await apiClient.delete<ApiResponse>(`/admin/users/${userId}`);
    return response.data;
  }
} export const userService = UserService;