import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RacingEntity, FocusType } from './types';
import { MOCK_FOCUS_ENTITIES } from './constants';

export type AppView = 'home' | 'races' | 'focus' | 'community' | 'gear';
export type RaceTab = 'schedule' | 'standings' | 'news' | 'data';

interface AppContextType {
  mainFocus: RacingEntity;
  setMainFocus: (entity: RacingEntity) => void;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  setView: (view: AppView) => void;
  raceTab: RaceTab;
  setRaceTab: (tab: RaceTab) => void;
  activeRaceSeries: string;
  setActiveRaceSeries: (seriesId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mainFocus, setMainFocus] = useState<RacingEntity>(MOCK_FOCUS_ENTITIES[0]);
  const [activeView, setActiveView] = useState<AppView>('home');
  const [raceTab, setRaceTab] = useState<RaceTab>('schedule');
  const [activeRaceSeries, setActiveRaceSeries] = useState('f1');

  return (
    <AppContext.Provider value={{ 
      mainFocus, 
      setMainFocus, 
      activeView, 
      setActiveView,
      setView: setActiveView,
      raceTab,
      setRaceTab,
      activeRaceSeries,
      setActiveRaceSeries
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
