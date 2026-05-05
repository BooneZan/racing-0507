import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Trophy, Users, Shield, Bell } from 'lucide-react';
import { useApp } from '../AppContext';
import EntityMark from './EntityMark';

export default function Shell({ children }: { children: React.ReactNode }) {
  const { activeView, setActiveView, mainFocus, userProfile } = useApp();

  const tabs = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'races', icon: Trophy, label: '赛事' },
    { id: 'focus', icon: null, label: '主关注' },
    { id: 'gear', icon: Shield, label: '模拟' },
    { id: 'community', icon: Users, label: '社区' },
  ] as const;

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] overflow-x-hidden selection:bg-racing-red/10">
      <header className="sticky top-0 z-50 bg-[#F8FAFC]/92 backdrop-blur-xl border-b border-slate-200/60">
        <div className="w-full max-w-md mx-auto h-14 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-[18px] leading-none font-display font-black italic text-racing-red flex items-center gap-0.5">
              INTAKE <span className="text-slate-900 not-italic">F1</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-sm flex items-center justify-center transition-colors active:bg-slate-100">
              <Bell className="w-4 h-4 text-slate-500" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-racing-red" />
            </button>
            <button
              onClick={() => setActiveView('profile')}
              className={`w-9 h-9 rounded-full overflow-hidden border transition-colors bg-white shadow-sm p-0.5 ${activeView === 'profile' ? 'border-racing-red' : 'border-slate-200/80'}`}
              aria-label="个人主页"
            >
              <img src={userProfile.avatar} alt="" className="w-full h-full rounded-full object-cover bg-slate-100" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-28 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full max-w-md mx-auto p-4"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-10 pt-4 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent">
        <div className="max-w-sm mx-auto h-16 glass-morphism rounded-full flex items-center justify-around px-4 shadow-2xl border-white/80">
          {tabs.map((tab) => {
            if (tab.id === 'focus') {
              const isActive = activeView === 'focus';

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveView('focus')}
                  aria-label="主关注"
                  className="h-12 w-12 flex items-center justify-center transition-colors"
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-colors ${isActive ? 'bg-racing-red/10 border-racing-red shadow-[0_0_0_3px_rgba(225,29,72,0.08)]' : 'bg-white/40 border-transparent'}`}>
                    <EntityMark entity={mainFocus} size="sm" flat />
                  </div>
                </button>
              );
            }

            const Icon = tab.icon;
            const isActive = activeView === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className="h-12 w-12 flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <div className={`transition-colors duration-200 ${isActive ? 'text-racing-red' : 'text-slate-400'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] font-bold transition-colors ${isActive ? 'text-racing-red' : 'text-slate-500'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
