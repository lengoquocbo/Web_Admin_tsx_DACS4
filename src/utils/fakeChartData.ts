import type { MeetingStats } from '../api/services/statistics.service';

/**
 * Generate fake chart data for testing/demo purposes
 * Creates realistic-looking data with some variation
 */
export function generateFakeChartData(days: number): MeetingStats[] {
  const data: MeetingStats[] = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Generate realistic count with some randomness
    // Weekends have lower activity
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const baseCount = isWeekend ? 5 : 15;
    const variance = isWeekend ? 3 : 8;
    
    const count = Math.floor(baseCount + Math.random() * variance);
    
    data.push({
      date: date.toISOString().split('T')[0], // Format: YYYY-MM-DD
      count: count
    });
  }
  
  return data;
}

/**
 * Generate fake data specifically for meetings
 * Meetings typically have lower counts than messages
 */
export function generateFakeMeetingsData(days: number): MeetingStats[] {
  const data: MeetingStats[] = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const baseCount = isWeekend ? 2 : 8;
    const variance = isWeekend ? 2 : 6;
    
    const count = Math.floor(baseCount + Math.random() * variance);
    
    data.push({
      date: date.toISOString().split('T')[0],
      count: count
    });
  }
  
  return data;
}

/**
 * Generate fake data specifically for messages
 * Messages typically have higher counts than meetings
 */
export function generateFakeMessagesData(days: number): MeetingStats[] {
  const data: MeetingStats[] = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const baseCount = isWeekend ? 50 : 150;
    const variance = isWeekend ? 30 : 100;
    
    const count = Math.floor(baseCount + Math.random() * variance);
    
    data.push({
      date: date.toISOString().split('T')[0],
      count: count
    });
  }
  
  return data;
}

// ===== FAKE DATA CỐ ĐỊNH - DÙNG ĐỂ TEST =====

/**
 * Fake meetings data - 7 days
 */
export const FAKE_MEETINGS_7DAYS: MeetingStats[] = [
  { date: '2025-01-27', count: 12 },
  { date: '2025-01-28', count: 15 },
  { date: '2025-01-29', count: 18 },
  { date: '2025-01-30', count: 14 },
  { date: '2025-01-31', count: 16 },
  { date: '2025-02-01', count: 8 },
  { date: '2025-02-02', count: 6 },
];

/**
 * Fake messages data - 7 days
 */
export const FAKE_MESSAGES_7DAYS: MeetingStats[] = [
  { date: '2025-01-27', count: 245 },
  { date: '2025-01-28', count: 312 },
  { date: '2025-01-29', count: 289 },
  { date: '2025-01-30', count: 267 },
  { date: '2025-01-31', count: 298 },
  { date: '2025-02-01', count: 156 },
  { date: '2025-02-02', count: 132 },
];

/**
 * Fake meetings data - 30 days
 */
export const FAKE_MEETINGS_30DAYS: MeetingStats[] = [
  { date: '2025-01-04', count: 10 },
  { date: '2025-01-05', count: 5 },
  { date: '2025-01-06', count: 14 },
  { date: '2025-01-07', count: 16 },
  { date: '2025-01-08', count: 18 },
  { date: '2025-01-09', count: 15 },
  { date: '2025-01-10', count: 13 },
  { date: '2025-01-11', count: 7 },
  { date: '2025-01-12', count: 6 },
  { date: '2025-01-13', count: 12 },
  { date: '2025-01-14', count: 17 },
  { date: '2025-01-15', count: 19 },
  { date: '2025-01-16', count: 14 },
  { date: '2025-01-17', count: 16 },
  { date: '2025-01-18', count: 8 },
  { date: '2025-01-19', count: 5 },
  { date: '2025-01-20', count: 11 },
  { date: '2025-01-21', count: 15 },
  { date: '2025-01-22', count: 18 },
  { date: '2025-01-23', count: 13 },
  { date: '2025-01-24', count: 14 },
  { date: '2025-01-25', count: 7 },
  { date: '2025-01-26', count: 6 },
  { date: '2025-01-27', count: 12 },
  { date: '2025-01-28', count: 15 },
  { date: '2025-01-29', count: 18 },
  { date: '2025-01-30', count: 14 },
  { date: '2025-01-31', count: 16 },
  { date: '2025-02-01', count: 8 },
  { date: '2025-02-02', count: 6 },
];

/**
 * Fake messages data - 30 days
 */
export const FAKE_MESSAGES_30DAYS: MeetingStats[] = [
  { date: '2025-01-04', count: 198 },
  { date: '2025-01-05', count: 145 },
  { date: '2025-01-06', count: 267 },
  { date: '2025-01-07', count: 289 },
  { date: '2025-01-08', count: 312 },
  { date: '2025-01-09', count: 276 },
  { date: '2025-01-10', count: 254 },
  { date: '2025-01-11', count: 167 },
  { date: '2025-01-12', count: 134 },
  { date: '2025-01-13', count: 223 },
  { date: '2025-01-14', count: 298 },
  { date: '2025-01-15', count: 321 },
  { date: '2025-01-16', count: 287 },
  { date: '2025-01-17', count: 301 },
  { date: '2025-01-18', count: 172 },
  { date: '2025-01-19', count: 149 },
  { date: '2025-01-20', count: 234 },
  { date: '2025-01-21', count: 276 },
  { date: '2025-01-22', count: 309 },
  { date: '2025-01-23', count: 265 },
  { date: '2025-01-24', count: 278 },
  { date: '2025-01-25', count: 156 },
  { date: '2025-01-26', count: 142 },
  { date: '2025-01-27', count: 245 },
  { date: '2025-01-28', count: 312 },
  { date: '2025-01-29', count: 289 },
  { date: '2025-01-30', count: 267 },
  { date: '2025-01-31', count: 298 },
  { date: '2025-02-01', count: 156 },
  { date: '2025-02-02', count: 132 },
];

/**
 * Get fake data based on range
 */
export function getFakeData(range: '7days' | '30days' | '90days', type: 'meetings' | 'messages'): MeetingStats[] {
  if (type === 'meetings') {
    if (range === '7days') return FAKE_MEETINGS_7DAYS;
    if (range === '30days') return FAKE_MEETINGS_30DAYS;
    return generateFakeMeetingsData(90); // 90 days too long to hardcode
  } else {
    if (range === '7days') return FAKE_MESSAGES_7DAYS;
    if (range === '30days') return FAKE_MESSAGES_30DAYS;
    return generateFakeMessagesData(90);
  }
}