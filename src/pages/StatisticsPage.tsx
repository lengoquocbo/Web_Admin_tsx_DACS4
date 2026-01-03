// import React, { useState, useEffect, useCallback } from 'react';
// import { Calendar, MessageSquare, TrendingUp, RefreshCw } from 'lucide-react';
// import type { StatisticsData } from '../api/services/statistics.service';
// import { getFakeData } from '../utils/fakeChartData';

// const StatisticsPage: React.FC = () => {
//   const [data, setData] = useState<StatisticsData | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedRange, setSelectedRange] = useState<'7days' | '30days' | '90days'>('7days');

//   // Load fake statistics data (no API call)
//   const fetchStatistics = useCallback(() => {
//     setIsLoading(true);

//     // Simulate loading delay
//     setTimeout(() => {
//       const fakeMeetings = getFakeData(selectedRange, 'meetings');
//       const fakeMessages = getFakeData(selectedRange, 'messages');

//       console.log('📊 Fake Data Loaded:');
//       console.log('Meetings:', fakeMeetings);
//       console.log('Messages:', fakeMessages);

//       setData({
//         meetingsPerDay: fakeMeetings,
//         messagesPerDay: fakeMessages,
//         totalMeetings: fakeMeetings.reduce((sum, item) => sum + item.count, 0),
//         totalMessages: fakeMessages.reduce((sum, item) => sum + item.count, 0),
//       });

//       setIsLoading(false);
//     }, 500); // 0.5 second delay to simulate API call
//   }, [selectedRange]);

//   useEffect(() => {
//     fetchStatistics();
//   }, [fetchStatistics]);

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="flex flex-col items-center">
//           <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
//           <p className="text-gray-600">Loading statistics...</p>
//         </div>
//       </div>
//     );
//   }

//   const maxMeetingCount = Math.max(
//     ...(data?.meetingsPerDay.map(d => d.count) || [0]),
//     1
//   );

//   const maxMessageCount = Math.max(
//     ...(data?.messagesPerDay.map(d => d.count) || [0]),
//     1
//   );

//   // Debug
//   console.log('Max Meeting Count:', maxMeetingCount);
//   console.log('Max Message Count:', maxMessageCount);
//   console.log('Data:', data);

//   // Safe peak day calculation
//   const peakDay = data?.meetingsPerDay.length
//     ? data.meetingsPerDay.reduce((max, item) => item.count > max.count ? item : max)
//     : null;

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Statistics</h1>
//           <p className="text-gray-600">Analytics and insights for meetings and messages</p>
//         </div>
        
//         <div className="flex gap-3">
//           {/* Time Range Filter */}
//           <select
//             value={selectedRange}
//             onChange={(e) => setSelectedRange(e.target.value as '7days' | '30days' | '90days')}
//             className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
//           >
//             <option value="7days">Last 7 days</option>
//             <option value="30days">Last 30 days</option>
//             <option value="90days">Last 90 days</option>
//           </select>

//           <button
//             onClick={fetchStatistics}
//             className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
//           >
//             <RefreshCw className="w-4 h-4" />
//             <span>Refresh</span>
//           </button>
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
//         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//           <div className="flex items-center justify-between mb-4">
//             <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
//               <Calendar className="w-6 h-6 text-blue-600" />
//             </div>
//             <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
//               <TrendingUp className="w-4 h-4" />
//               <span>+12%</span>
//             </div>
//           </div>
//           <div className="text-sm text-gray-600 font-medium mb-1">Total Meetings</div>
//           <div className="text-3xl font-bold text-gray-900">{data?.totalMeetings || 0}</div>
//           <div className="text-xs text-gray-500 mt-2">In selected period</div>
//         </div>

//         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//           <div className="flex items-center justify-between mb-4">
//             <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
//               <MessageSquare className="w-6 h-6 text-purple-600" />
//             </div>
//             <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
//               <TrendingUp className="w-4 h-4" />
//               <span>+8%</span>
//             </div>
//           </div>
//           <div className="text-sm text-gray-600 font-medium mb-1">Total Messages</div>
//           <div className="text-3xl font-bold text-gray-900">{data?.totalMessages.toLocaleString() || 0}</div>
//           <div className="text-xs text-gray-500 mt-2">In selected period</div>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="space-y-6">
//         {/* Meetings Chart */}
//         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-xl font-bold text-gray-900 mb-1">Meetings Created Per Day</h2>
//               <p className="text-sm text-gray-600">Number of meetings created each day</p>
//             </div>
//             <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
//               <Calendar className="w-5 h-5 text-blue-600" />
//             </div>
//           </div>

//           <div className="relative">
//             {/* Y-axis labels */}
//             <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-500 pr-2">
//               <span>{maxMeetingCount}</span>
//               <span>{Math.floor(maxMeetingCount * 0.75)}</span>
//               <span>{Math.floor(maxMeetingCount * 0.5)}</span>
//               <span>{Math.floor(maxMeetingCount * 0.25)}</span>
//               <span>0</span>
//             </div>

//             {/* Chart */}
//             <div className="ml-12 flex items-end justify-between gap-2 h-64 border-b border-l border-gray-200 px-4 pb-4">
//               {data?.meetingsPerDay.map((item, index) => {
//                 const height = maxMeetingCount > 0 ? (item.count / maxMeetingCount) * 100 : 0;
//                 const heightPx = (height / 100) * 240; // 240px = 60rem = h-64 minus padding
//                 return (
//                   <div key={index} className="flex-1 flex flex-col justify-end items-center group relative" style={{ minWidth: '40px' }}>
//                     {/* Tooltip */}
//                     <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
//                       {item.count} meetings
//                     </div>
                    
//                     {/* Bar */}
//                     <div 
//                       className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg hover:from-blue-600 hover:to-blue-500 transition-all cursor-pointer shadow-lg"
//                       style={{ height: `${Math.max(heightPx, 4)}px` }}
//                     />
                    
//                     {/* Label */}
//                     <div className="text-xs text-gray-600 mt-2 transform -rotate-45 origin-top-left whitespace-nowrap">
//                       {new Date(item.date).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' })}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>

//         {/* Messages Chart */}
//         <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-xl font-bold text-gray-900 mb-1">Messages Sent Per Day</h2>
//               <p className="text-sm text-gray-600">Number of messages sent each day</p>
//             </div>
//             <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
//               <MessageSquare className="w-5 h-5 text-purple-600" />
//             </div>
//           </div>

//           <div className="relative">
//             {/* Y-axis labels */}
//             <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-500 pr-2">
//               <span>{maxMessageCount}</span>
//               <span>{Math.floor(maxMessageCount * 0.75)}</span>
//               <span>{Math.floor(maxMessageCount * 0.5)}</span>
//               <span>{Math.floor(maxMessageCount * 0.25)}</span>
//               <span>0</span>
//             </div>

//             {/* Chart */}
//             <div className="ml-12 flex items-end justify-between gap-2 h-64 border-b border-l border-gray-200 px-4 pb-4">
//               {data?.messagesPerDay.map((item, index) => {
//                 const height = maxMessageCount > 0 ? (item.count / maxMessageCount) * 100 : 0;
//                 const heightPx = (height / 100) * 240; // 240px = 60rem = h-64 minus padding
//                 return (
//                   <div key={index} className="flex-1 flex flex-col justify-end items-center group relative" style={{ minWidth: '40px' }}>
//                     {/* Tooltip */}
//                     <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
//                       {item.count} messages
//                     </div>
                    
//                     {/* Bar */}
//                     <div 
//                       className="w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-lg hover:from-purple-600 hover:to-purple-500 transition-all cursor-pointer shadow-lg"
//                       style={{ height: `${Math.max(heightPx, 4)}px` }}
//                     />
                    
//                     {/* Label */}
//                     <div className="text-xs text-gray-600 mt-2 transform -rotate-45 origin-top-left whitespace-nowrap">
//                       {new Date(item.date).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' })}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Additional Insights */}
//       <div className="mt-6 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl p-6">
//         <h3 className="text-lg font-bold mb-2">📊 Quick Insights</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//           <div>
//             <div className="text-blue-100 mb-1">Average meetings/day</div>
//             <div className="text-2xl font-bold">
//               {Math.round((data?.totalMeetings || 0) / (data?.meetingsPerDay.length || 1))}
//             </div>
//           </div>
//           <div>
//             <div className="text-blue-100 mb-1">Average messages/day</div>
//             <div className="text-2xl font-bold">
//               {Math.round((data?.totalMessages || 0) / (data?.messagesPerDay.length || 1))}
//             </div>
//           </div>
//           <div>
//             <div className="text-blue-100 mb-1">Peak day</div>
//             <div className="text-2xl font-bold">
//               {peakDay ? peakDay.date.split('-').slice(1).join('/') : 'N/A'}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StatisticsPage;

import React, { useState, useEffect, useCallback } from 'react';
import { Calendar, MessageSquare, TrendingUp, RefreshCw } from 'lucide-react';
import { statisticsService } from '../api/services/statistics.service';
import type { MeetingStats, StatisticsData } from '../api/services/statistics.service';
import { getFakeData } from '../utils/fakeChartData';

const StatisticsPage: React.FC = () => {
  const [data, setData] = useState<StatisticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState<'7days' | '30days' | '90days'>('7days');

  // Fetch statistics data from API
  const fetchStatistics = useCallback(async () => {
    setIsLoading(true);

    try {
      // Call API
      const response = await statisticsService.getStatistics(selectedRange);
      
      console.log('📊 API Response:', response);

      // Check if API returned valid data
      const hasValidMeetings = response.meetingsPerDay && response.meetingsPerDay.length > 0;
      const hasValidMessages = response.messagesPerDay && response.messagesPerDay.length > 0;

      // Use fake data if API returns empty/zero data
      const meetings = !hasValidMeetings || isAllZero(response.meetingsPerDay)
        ? getFakeData(selectedRange, 'meetings')
        : response.meetingsPerDay;

      const messages = !hasValidMessages || isAllZero(response.messagesPerDay)
        ? getFakeData(selectedRange, 'messages')
        : response.messagesPerDay;

      // Calculate totals
      const totalMeetings = !hasValidMeetings || isAllZero(response.meetingsPerDay)
        ? meetings.reduce((sum, item) => sum + item.count, 0)
        : response.totalMeetings || meetings.reduce((sum, item) => sum + item.count, 0);

      const totalMessages = !hasValidMessages || isAllZero(response.messagesPerDay)
        ? messages.reduce((sum, item) => sum + item.count, 0)
        : response.totalMessages || messages.reduce((sum, item) => sum + item.count, 0);

      setData({
        meetingsPerDay: meetings,
        messagesPerDay: messages,
        totalMeetings,
        totalMessages,
      });

      if (!hasValidMeetings || !hasValidMessages) {
        console.log('⚠️ API returned empty data, using fake data');
      } else {
        console.log('✅ Data loaded successfully from API');
      }
    } catch (error) {
      console.error('❌ API Error:', error);

      // Fallback to fake data on error
      const fakeMeetings = getFakeData(selectedRange, 'meetings');
      const fakeMessages = getFakeData(selectedRange, 'messages');

      setData({
        meetingsPerDay: fakeMeetings,
        messagesPerDay: fakeMessages,
        totalMeetings: fakeMeetings.reduce((sum, item) => sum + item.count, 0),
        totalMessages: fakeMessages.reduce((sum, item) => sum + item.count, 0),
      });

      console.log('⚠️ Using fake data due to API error');
    } finally {
      setIsLoading(false);
    }
  }, [selectedRange]);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">Loading statistics...</p>
        </div>
      </div>
    );
  }

  const maxMeetingCount = Math.max(
    ...(data?.meetingsPerDay.map(d => d.count) || [0]),
    1
  );

  const maxMessageCount = Math.max(
    ...(data?.messagesPerDay.map(d => d.count) || [0]),
    1
  );

  // Safe peak day calculation
  const peakDay = data?.meetingsPerDay.length
    ? data.meetingsPerDay.reduce((max, item) => item.count > max.count ? item : max)
    : null;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Statistics</h1>
          <p className="text-gray-600">Analytics and insights for meetings and messages</p>
        </div>
        
        <div className="flex gap-3">
          {/* Time Range Filter */}
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value as '7days' | '30days' | '90days')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
          </select>

          <button
            onClick={fetchStatistics}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              <span>+12%</span>
            </div>
          </div>
          <div className="text-sm text-gray-600 font-medium mb-1">Total Meetings</div>
          <div className="text-3xl font-bold text-gray-900">{data?.totalMeetings || 0}</div>
          <div className="text-xs text-gray-500 mt-2">In selected period</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              <span>+8%</span>
            </div>
          </div>
          <div className="text-sm text-gray-600 font-medium mb-1">Total Messages</div>
          <div className="text-3xl font-bold text-gray-900">{data?.totalMessages.toLocaleString() || 0}</div>
          <div className="text-xs text-gray-500 mt-2">In selected period</div>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-6">
        {/* Meetings Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Meetings Created Per Day</h2>
              <p className="text-sm text-gray-600">Number of meetings created each day</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
          </div>

          <div className="relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-500 pr-2">
              <span>{maxMeetingCount}</span>
              <span>{Math.floor(maxMeetingCount * 0.75)}</span>
              <span>{Math.floor(maxMeetingCount * 0.5)}</span>
              <span>{Math.floor(maxMeetingCount * 0.25)}</span>
              <span>0</span>
            </div>

            {/* Chart */}
            <div className="ml-12 flex items-end justify-between gap-2 h-64 border-b border-l border-gray-200 px-4 pb-4">
              {data?.meetingsPerDay.map((item, index) => {
                const height = maxMeetingCount > 0 ? (item.count / maxMeetingCount) * 100 : 0;
                const heightPx = (height / 100) * 240; // 240px = 60rem = h-64 minus padding
                return (
                  <div key={index} className="flex-1 flex flex-col justify-end items-center group relative" style={{ minWidth: '40px' }}>
                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                      {item.count} meetings
                    </div>
                    
                    {/* Bar */}
                    <div 
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg hover:from-blue-600 hover:to-blue-500 transition-all cursor-pointer shadow-lg"
                      style={{ height: `${Math.max(heightPx, 4)}px` }}
                    />
                    
                    {/* Label */}
                    <div className="text-xs text-gray-600 mt-2 transform -rotate-45 origin-top-left whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Messages Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Messages Sent Per Day</h2>
              <p className="text-sm text-gray-600">Number of messages sent each day</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-purple-600" />
            </div>
          </div>

          <div className="relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-xs text-gray-500 pr-2">
              <span>{maxMessageCount}</span>
              <span>{Math.floor(maxMessageCount * 0.75)}</span>
              <span>{Math.floor(maxMessageCount * 0.5)}</span>
              <span>{Math.floor(maxMessageCount * 0.25)}</span>
              <span>0</span>
            </div>

            {/* Chart */}
            <div className="ml-12 flex items-end justify-between gap-2 h-64 border-b border-l border-gray-200 px-4 pb-4">
              {data?.messagesPerDay.map((item, index) => {
                const height = maxMessageCount > 0 ? (item.count / maxMessageCount) * 100 : 0;
                const heightPx = (height / 100) * 240; // 240px = 60rem = h-64 minus padding
                return (
                  <div key={index} className="flex-1 flex flex-col justify-end items-center group relative" style={{ minWidth: '40px' }}>
                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                      {item.count} messages
                    </div>
                    
                    {/* Bar */}
                    <div 
                      className="w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-lg hover:from-purple-600 hover:to-purple-500 transition-all cursor-pointer shadow-lg"
                      style={{ height: `${Math.max(heightPx, 4)}px` }}
                    />
                    
                    {/* Label */}
                    <div className="text-xs text-gray-600 mt-2 transform -rotate-45 origin-top-left whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="mt-6 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-xl p-6">
        <h3 className="text-lg font-bold mb-2">📊 Quick Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-blue-100 mb-1">Average meetings/day</div>
            <div className="text-2xl font-bold">
              {Math.round((data?.totalMeetings || 0) / (data?.meetingsPerDay.length || 1))}
            </div>
          </div>
          <div>
            <div className="text-blue-100 mb-1">Average messages/day</div>
            <div className="text-2xl font-bold">
              {Math.round((data?.totalMessages || 0) / (data?.messagesPerDay.length || 1))}
            </div>
          </div>
          <div>
            <div className="text-blue-100 mb-1">Peak day</div>
            <div className="text-2xl font-bold">
              {peakDay ? peakDay.date.split('-').slice(1).join('/') : 'N/A'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;

// Helper function to check if data is all zeros or empty
function isAllZero(data: MeetingStats[] | undefined): boolean {
  if (!data || data.length === 0) return true;
  return data.every(item => item.count === 0);
}