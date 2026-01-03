import axios from 'axios';
import api from '../config/axios.config';

// =============================================
// INTERFACES & TYPES
// =============================================

export interface ActiveConnection {
  userId: string;
  userName: string;
  ipAddress: string;
  connectedAt: string;
  lastActivity: string;
  userAgent?: string;
}

export interface SystemStatusData {
  isHealthy: boolean;
  serverUptime: number;
  activeConnections: number;
  cpuUsage: number;
  memoryUsage: number;
  connections: ActiveConnection[];
}

export interface ApiResponse<T> {
  isSuccess: boolean;
  data?: T;
  total?: number;
  errorMessage?: string;
}

export interface DisconnectResponse {
  message: string;
}

// =============================================
// HELPER METHODS
// =============================================

/**
 * Xử lý lỗi API và trả về message dễ đọc
 */
const handleError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    // Lỗi từ server
    if (error.response) {
      const apiError = error.response.data as ApiResponse<unknown>;
      return apiError.errorMessage || `Error ${error.response.status}: ${error.response.statusText}`;
    }
    
    // Lỗi network
    if (error.request) {
      return 'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.';
    }
  }
  
  // Lỗi khác
  return error instanceof Error ? error.message : 'Đã xảy ra lỗi không xác định';
}

// =============================================
// SERVICE CLASS
// =============================================

class SystemService {
  private readonly BASE_URL = '/admin/system';

  // =============================================
  // PUBLIC API METHODS
  // =============================================

  /**
   * Lấy thông tin trạng thái hệ thống
   * GET /api/admin/system/status
   */
  async getSystemStatus(): Promise<SystemStatusData> {
    try {
      const response = await api.get<ApiResponse<SystemStatusData>>(
        `${this.BASE_URL}/status`
      );

      if (response.data.isSuccess && response.data.data) {
        return response.data.data;
      }

      throw new Error(response.data.errorMessage || 'Failed to fetch system status');
    } catch (error) {
      const errorMessage = handleError(error);
      console.error('Error fetching system status:', errorMessage);
      throw new Error(errorMessage);
    }
  }

  /**
   * Lấy danh sách các kết nối đang hoạt động
   * GET /api/admin/system/connections
   */
  async getActiveConnections(): Promise<ActiveConnection[]> {
    try {
      const response = await api.get<ApiResponse<ActiveConnection[]>>(
        `${this.BASE_URL}/connections`
      );

      if (response.data.isSuccess && response.data.data) {
        return response.data.data;
      }

      throw new Error(response.data.errorMessage || 'Failed to fetch connections');
    } catch (error) {
      const errorMessage = handleError(error);
      console.error('Error fetching connections:', errorMessage);
      throw new Error(errorMessage);
    }
  }

  /**
   * Ngắt kết nối của một user
   * POST /api/admin/system/connections/{userId}/disconnect
   */
  async disconnectUser(userId: string): Promise<DisconnectResponse> {
    try {
      const response = await api.post<ApiResponse<DisconnectResponse>>(
        `${this.BASE_URL}/connections/${userId}/disconnect`
      );

      if (response.data.isSuccess && response.data.data) {
        return response.data.data;
      }

      throw new Error(response.data.errorMessage || 'Failed to disconnect user');
    } catch (error) {
      const errorMessage = handleError(error);
      console.error('Error disconnecting user:', errorMessage);
      throw new Error(errorMessage);
    }
  }

  /**
   * Kiểm tra kết nối API có hoạt động không
   */
  async healthCheck(): Promise<boolean> {
    try {
      await this.getSystemStatus();
      return true;
    } catch {
      return false;
    }
  }
}


// =============================================
// EXPORT SINGLETON INSTANCE
// =============================================

export const systemService = new SystemService();
export default systemService;