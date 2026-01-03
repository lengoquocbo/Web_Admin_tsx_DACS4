import React, { useState, useEffect } from 'react';
import { Activity, Server, Users, Globe, Clock, RefreshCw, AlertCircle, UserX, CheckCircle } from 'lucide-react';
import { systemService } from '../../api/services/System.service';
import type { SystemStatusData } from '../../api/services/System.service';

const SystemStatus: React.FC = () => {
  const [data, setData] = useState<SystemStatusData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [disconnectingUserId, setDisconnectingUserId] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const fetchSystemStatus = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const statusData = await systemService.getSystemStatus();
      setData(statusData);
      setLastUpdate(new Date());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định';
      console.error('Failed to fetch system status:', errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnectUser = async (userId: string, userName: string) => {
    if (!window.confirm(`Bạn có chắc muốn ngắt kết nối của ${userName}?`)) {
      return;
    }

    setDisconnectingUserId(userId);

    try {
      const result = await systemService.disconnectUser(userId);
      alert(`✅ ${result.message}`);
      // Refresh data after disconnect
      await fetchSystemStatus();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định';
      alert(`❌ Lỗi: ${errorMessage}`);
    } finally {
      setDisconnectingUserId(null);
    }
  };

  useEffect(() => {
    fetchSystemStatus();
    // Auto refresh every 30 seconds
    const interval = setInterval(fetchSystemStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getTimeSince = (isoString: string) => {
    const now = new Date();
    const time = new Date(isoString);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} giờ trước`;
    return `${Math.floor(diffHours / 24)} ngày trước`;
  };

  const getStatusColor = (value: number, type: 'cpu' | 'memory') => {
    if (type === 'cpu') {
      if (value < 50) return 'text-green-300';
      if (value < 80) return 'text-yellow-300';
      return 'text-red-300';
    }
    if (value < 60) return 'text-green-300';
    if (value < 85) return 'text-yellow-300';
    return 'text-red-300';
  };

  const getProgressBarColor = (value: number, type: 'cpu' | 'memory') => {
    if (type === 'cpu') {
      if (value < 50) return 'bg-green-400';
      if (value < 80) return 'bg-yellow-400';
      return 'bg-red-400';
    }
    if (value < 60) return 'bg-green-400';
    if (value < 85) return 'bg-yellow-400';
    return 'bg-red-400';
  };

  if (isLoading && !data) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-3 text-lg">Đang tải trạng thái hệ thống...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/20 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">System Status</h3>
              <p className="text-blue-100 text-sm">Giám sát thời gian thực</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {data?.isHealthy ? (
              <div className="flex items-center space-x-2 bg-green-500/30 px-4 py-2 rounded-full border border-green-400/30">
                <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium">Healthy</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 bg-red-500/30 px-4 py-2 rounded-full border border-red-400/30">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Unhealthy</span>
              </div>
            )}
            
            <button
              onClick={fetchSystemStatus}
              disabled={isLoading}
              className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Làm mới"
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/20 border border-red-400/30 rounded-lg flex items-start space-x-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm flex-1">
              <strong className="font-semibold">Lỗi kết nối API:</strong>
              <p className="mt-1 text-red-100">{error}</p>
            </div>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      {data && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white/5">
            {/* CPU Usage */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <Activity className="w-6 h-6 text-blue-200" />
                <div className={`text-2xl font-bold ${getStatusColor(data.cpuUsage, 'cpu')}`}>
                  {data.cpuUsage.toFixed(1)}%
                </div>
              </div>
              <div className="text-xs text-blue-200 mb-2">CPU Usage</div>
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full ${getProgressBarColor(data.cpuUsage, 'cpu')} transition-all duration-500`}
                  style={{ width: `${Math.min(data.cpuUsage, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Memory Usage */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <Server className="w-6 h-6 text-purple-200" />
                <div className={`text-2xl font-bold ${getStatusColor(data.memoryUsage, 'memory')}`}>
                  {data.memoryUsage.toFixed(1)}%
                </div>
              </div>
              <div className="text-xs text-purple-200 mb-2">Memory Usage</div>
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full ${getProgressBarColor(data.memoryUsage, 'memory')} transition-all duration-500`}
                  style={{ width: `${Math.min(data.memoryUsage, 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Active Users */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <Users className="w-6 h-6 text-green-200" />
                <div className="text-2xl font-bold text-green-300">
                  {data.activeConnections}
                </div>
              </div>
              <div className="text-xs text-green-200 mb-2">Active Users</div>
              <div className="text-xs text-white/60">
                {data.connections.length} connection{data.connections.length !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Server Uptime */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-200">
              <div className="flex items-center justify-between mb-3">
                <Clock className="w-6 h-6 text-yellow-200" />
                <div className="text-lg font-bold text-yellow-300">
                  {formatUptime(data.serverUptime)}
                </div>
              </div>
              <div className="text-xs text-yellow-200 mb-2">Server Uptime</div>
              <div className="text-xs text-white/60">
                {Math.floor(data.serverUptime / 3600)} giờ
              </div>
            </div>
          </div>

          {/* Active Connections */}
          <div className="p-6 pt-0">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full flex items-center justify-between p-4 bg-white/10 hover:bg-white/15 rounded-xl transition-all duration-200 border border-white/10"
            >
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5" />
                <span className="font-semibold text-lg">
                  Kết nối đang hoạt động
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                  {data.connections.length}
                </span>
              </div>
              <svg
                className={`w-5 h-5 transition-transform duration-200 ${showDetails ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showDetails && (
              <div className="mt-4 space-y-3 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
                {data.connections.length > 0 ? (
                  data.connections.map((conn, index) => (
                    <div
                      key={conn.userId}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-200 border border-white/10 animate-fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-base font-bold shadow-lg">
                            {conn.userName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-semibold text-base">{conn.userName}</div>
                            <div className="text-xs text-blue-200 font-mono">ID: {conn.userId}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1 bg-green-500/20 px-2 py-1 rounded-full">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-xs text-green-200">Online</span>
                          </div>
                          
                          <button
                            onClick={() => handleDisconnectUser(conn.userId, conn.userName)}
                            disabled={disconnectingUserId === conn.userId}
                            className="p-2 hover:bg-red-500/30 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group border border-transparent hover:border-red-400/30"
                            title="Ngắt kết nối"
                          >
                            {disconnectingUserId === conn.userId ? (
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <UserX className="w-4 h-4 group-hover:text-red-200 transition-colors" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg">
                          <Globe className="w-4 h-4 text-blue-200 flex-shrink-0" />
                          <span className="text-blue-100 font-medium">IP:</span>
                          <span className="font-mono font-semibold">{conn.ipAddress}</span>
                        </div>

                        <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg flex-wrap">
                          <Clock className="w-4 h-4 text-purple-200 flex-shrink-0" />
                          <span className="text-purple-100 font-medium">Kết nối:</span>
                          <span>{formatTime(conn.connectedAt)}</span>
                          <span className="text-xs text-purple-200 bg-purple-500/20 px-2 py-0.5 rounded-full">
                            {getTimeSince(conn.connectedAt)}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg">
                          <Activity className="w-4 h-4 text-green-200 flex-shrink-0" />
                          <span className="text-green-100 font-medium">Hoạt động gần nhất:</span>
                          <span className="text-xs text-green-200 bg-green-500/20 px-2 py-0.5 rounded-full">
                            {getTimeSince(conn.lastActivity)}
                          </span>
                        </div>

                        {conn.userAgent && (
                          <div className="flex items-start space-x-2 bg-white/5 p-2 rounded-lg mt-2">
                            <Server className="w-4 h-4 text-yellow-200 flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <span className="text-yellow-100 text-xs font-medium">Thiết bị:</span>
                              <div className="text-xs text-white/70 font-mono break-all mt-1 leading-relaxed">
                                {conn.userAgent}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-white/5 rounded-xl">
                    <Users className="w-16 h-16 mx-auto mb-3 opacity-30" />
                    <p className="text-white/60 text-lg">Không có kết nối đang hoạt động</p>
                    <p className="text-white/40 text-sm mt-1">Hệ thống đang chờ người dùng kết nối</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 pb-6">
            <div className="flex items-center justify-between text-xs bg-white/5 p-3 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-200">
                <CheckCircle className="w-3 h-3" />
                <span>Cập nhật lần cuối: {lastUpdate.toLocaleTimeString('vi-VN')}</span>
              </div>
              <div className="flex items-center space-x-2 text-purple-200">
                <RefreshCw className="w-3 h-3" />
                <span>Tự động làm mới mỗi 30s</span>
              </div>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};

export default SystemStatus;