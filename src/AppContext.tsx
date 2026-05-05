import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RacingEntity, UserProfile } from './types';
import { MOCK_FOCUS_ENTITIES } from './constants';

export type AppView = 'home' | 'races' | 'focus' | 'community' | 'gear' | 'profile';
export type RaceTab = 'news' | 'schedule' | 'results' | 'standings' | 'live' | 'data';

interface AppContextType {
  mainFocus: RacingEntity;
  setMainFocus: (entity: RacingEntity) => void;
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  setView: (view: AppView) => void;
  raceTab: RaceTab;
  setRaceTab: (tab: RaceTab) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mainFocus, setMainFocus] = useState<RacingEntity>(MOCK_FOCUS_ENTITIES[0]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Aiboo Racing',
    handle: '@aiboo_racing',
    avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=AibooRacing',
    bio: '周末跑 ACC，平时研究设备和 F1 策略。',
    team: 'Intake Garage',
    level: '模拟车手 Lv.18',
    bestLap: 'ACC · Monza GT3 1:47.8',
    favoriteGames: ['ACC', 'iRacing', 'EA WRC'],
    rig: ['Moza R12', 'Simagic P1000', '34 寸单屏', 'GT Omega ART'],
    collections: ['设备参数页', 'FFB 设置模板', '社区比赛报名']
  });
  const [activeView, setActiveView] = useState<AppView>('home');
  const [raceTab, setRaceTab] = useState<RaceTab>('schedule');

  return (
    <AppContext.Provider value={{ 
      mainFocus, 
      setMainFocus, 
      userProfile,
      setUserProfile,
      activeView, 
      setActiveView,
      setView: setActiveView,
      raceTab,
      setRaceTab
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
