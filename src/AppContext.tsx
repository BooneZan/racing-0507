import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RacingEntity, FocusType } from './types';
import { MOCK_FOCUS_ENTITIES } from './constants';

interface AppContextType {
  mainFocus: RacingEntity;
  setMainFocus: (entity: RacingEntity) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  setView: (view: string) => void;
  isSimMode: boolean;
  setIsSimMode: (mode: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mainFocus, setMainFocus] = useState<RacingEntity>(MOCK_FOCUS_ENTITIES[0]);
  const [activeView, setActiveView] = useState('home');
  const [isSimMode, setIsSimMode] = useState(false);

  return (
    <AppContext.Provider value={{ 
      mainFocus, 
      setMainFocus, 
      activeView, 
      setActiveView,
      setView: setActiveView,
      isSimMode,
      setIsSimMode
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
