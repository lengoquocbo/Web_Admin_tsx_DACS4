import apiClient from '../config/axios.config';

// Types
export interface MeetingStats {
  date: string;
  count: number;
}

export interface MessageStats {
  date: string;
  count: number;
}

export interface StatisticsData {
  meetingsPerDay: MeetingStats[];
  messagesPerDay: MessageStats[];
  totalMeetings: number;
  totalMessages: number;
}

export interface OverviewData {
  totalUsers: number;
  totalMeetings: number;
  totalGroups: number;
  activeMeetings: number;
  activeUsersToday: number;
}

interface ApiResponse<T> {
  isSuccess: boolean;
  data: T;
  errorMessage?: string;
}

// Service
export const statisticsService = {
  async getStatistics(range: '7days' | '30days' | '90days' = '7days'): Promise<StatisticsData> {
    const response = await apiClient.get<ApiResponse<StatisticsData>>('/admin/statistics/allmessage', {
      params: { range },
    });
    return response.data.data;
  },

  async getOverview(): Promise<OverviewData> {
    const response = await apiClient.get<ApiResponse<OverviewData>>('/admin/statistics/overview');
    return response.data.data;
  },
};