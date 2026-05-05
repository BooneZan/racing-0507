/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FocusType = 'TEAM' | 'DRIVER' | 'BRAND';

export interface RacingEntity {
  id: string;
  seriesId: string;
  name: string;
  image: string;
  color: string;
  type: 'TEAM' | 'DRIVER';
  // 详细资料
  founded?: string; // 车队成立年份
  headquarters?: string; // 车队总部
  dob?: string; // 车手出生日期
  nationality?: string; // 车手国籍
  championships: number; // 冠军数量
  bio: string; // 简介
  recentRank?: string; // 最近排名
}

export interface NewsItem {
  id: string;
  title: string;
  summary?: string;
  source: string;
  time: string;
  category?: string;
  image: string;
  tags: string[];
}

export interface RaceSeries {
  id: string;
  name: string;
  logo: string;
  description: string;
  region?: string;
  level?: string;
}

export interface DriverStanding {
  position: number;
  driver: string;
  team: string;
  points: number;
  trend: 'up' | 'down' | 'steady';
}

export interface TeamStanding {
  position: number;
  team: string;
  points: number;
}

export interface TeamData {
  id: string;
  name: string;
  logo: string;
  base: string;
  drivers: string[];
  championships: number;
  carImage: string;
  color: string;
}

export interface TrackDetail {
  length: string;
  laps: number;
  record: {
    time: string;
    driver: string;
    year: number;
  };
  turns: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export interface RaceSession {
  id: string;
  name: string;
  time: string;
  status: 'UPCOMING' | 'LIVE' | 'FINISHED';
  result?: string;
  laps?: number;
}

export interface RaceEvent {
  id: string;
  seriesId: string;
  name: string;
  circuit: string;
  date: string;
  sessions: RaceSession[];
  status: 'UPCOMING' | 'LIVE' | 'FINISHED';
  trackDetail?: TrackDetail;
}

export interface SimSetup {
  id: string;
  game: string;
  car: string;
  track: string;
  author: string;
  settings: Record<string, string>;
  difficulty: string;
}

export interface SimTool {
  id: string;
  label: string;
  icon: string;
}

export interface GearItem {
  id: string;
  brand: string;
  name: string;
  type: string;
  price: string;
  rating: number;
  image: string;
  specs: Record<string, string>;
}

export interface CommunityPost {
  id: string;
  author: string;
  authorAvatar: string;
  title: string;
  content: string;
  likes: number;
  comments: number;
  tags: string[];
}

export interface NewsChannel {
  id: string;
  label: string;
  description: string;
  count: string;
  accent: string;
}

export interface SeriesHubInfo {
  seriesId: string;
  slogan: string;
  basics: Array<{
    label: string;
    value: string;
  }>;
  guideCards: Array<{
    title: string;
    description: string;
    meta: string;
  }>;
  media: Array<{
    type: string;
    title: string;
    meta: string;
  }>;
}

export interface SeriesStandings {
  seriesId: string;
  drivers: DriverStanding[];
  teams: TeamStanding[];
}
