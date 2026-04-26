import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Trophy, Users, Shield, Search, Bell, Menu, Zap } from 'lucide-react';
import { useApp } from '../AppContext';

export default function Shell({ children }: { children: React.ReactNode }) {
  const { activeView, setActiveView, mainFocus, isSimMode, setIsSimMode } = useApp();

  const tabs = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'races', icon: Trophy, label: '赛事' },
    { id: 'focus', icon: null, label: '专注' }, // Center placeholder
    { id: 'community', icon: Users, label: '社区' },
    { id: 'gear', icon: Shield, label: '装备' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] overflow-x-hidden selection:bg-racing-red/10">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 glass-morphism border-none px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-display font-black italic text-racing-red flex items-center gap-1">
             INTAKE <span className="text-slate-900 not-italic">F1</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100/80 rounded-full p-0.5 border border-slate-200">
            <button 
              onClick={() => setIsSimMode(false)}
              className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${!isSimMode ? 'bg-white text-racing-red shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              真实
            </button>
            <button 
              onClick={() => setIsSimMode(true)}
              className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${isSimMode ? 'bg-white text-racing-red shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              模拟
            </button>
          </div>
          <div className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200">
            <Bell className="w-4 h-4 text-slate-600" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-28 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-md mx-auto p-4"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Tab Bar - Mobile Optimized */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-10 pt-4 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent">
        <div className="max-w-sm mx-auto h-16 glass-morphism rounded-full flex items-center justify-around px-4 shadow-2xl border-white/80">
          {tabs.map((tab) => {
            if (tab.id === 'focus') {
              const isActive = activeView === 'focus';
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveView('focus')}
                  className="flex flex-col items-center gap-1 w-12 pt-1 transition-all active:scale-90"
                >
                  <div className={`w-8 h-8 rounded-full overflow-hidden border transition-all ${isActive ? 'border-racing-red ring-2 ring-racing-red/20 scale-110' : 'border-slate-200'}`}>
                    <img 
                      src={mainFocus.image} 
                      alt={mainFocus.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <span className={`text-[10px] font-bold transition-colors ${isActive ? 'text-racing-red' : 'text-slate-500'}`}>
                   {mainFocus.name.split(' ')[0]}
                  </span>
                  {isActive && (
                    <motion.div layoutId="tab-dot" className="w-1 h-1 rounded-full bg-racing-red mt-0.5 shadow-[0_0_8px_rgba(225,29,72,0.6)]" />
                  )}
                </button>
              );
            }

            const Icon = tab.icon!;
            const isActive = activeView === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className="flex flex-col items-center gap-1 w-12 pt-1 transition-all active:scale-90"
              >
                <div className={`transition-all duration-300 ${isActive ? 'text-racing-red' : 'text-slate-400'}`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'fill-racing-red/10' : ''}`} />
                </div>
                <span className={`text-[10px] font-bold transition-colors ${isActive ? 'text-racing-red' : 'text-slate-500'}`}>
                  {tab.label}
                </span>
                {isActive && (
                   <motion.div layoutId="tab-dot" className="w-1 h-1 rounded-full bg-racing-red mt-0.5 shadow-[0_0_8px_rgba(225,29,72,0.6)]" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
