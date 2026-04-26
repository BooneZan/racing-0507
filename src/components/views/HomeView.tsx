import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, MessageSquare, Heart, Share2, TrendingUp, Calendar, BarChart2, Users, Shield, Zap, Map, Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_NEWS, MOCK_RACES, MOCK_CAROUSEL } from '../../constants';
import { useApp } from '../../AppContext';

export default function HomeView() {
  const { setView } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % MOCK_CAROUSEL.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* 顶部轮播图 */}
      <div className="relative h-56 rounded-3xl overflow-hidden group shadow-2xl border border-white/50">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <img 
              src={MOCK_CAROUSEL[currentSlide].image} 
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[5000ms] ease-out"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex gap-2 mb-3">
                {MOCK_CAROUSEL[currentSlide].tags.map(tag => (
                  <span key={tag} className="text-[9px] font-bold bg-white/10 backdrop-blur-md text-white px-2 py-0.5 rounded border border-white/20">{tag === 'FEATURED' ? '专题' : tag}</span>
                ))}
              </div>
              <h3 className="text-xl font-bold leading-tight text-white italic">
                {MOCK_CAROUSEL[currentSlide].title}
              </h3>
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* 指示器 */}
        <div className="absolute top-6 right-6 flex flex-col gap-1.5">
          {MOCK_CAROUSEL.map((_, i) => (
            <motion.div 
              key={i} 
              animate={{ height: i === currentSlide ? 24 : 6, opacity: i === currentSlide ? 1 : 0.3 }}
              className="w-1 rounded-full bg-white transition-all" 
            />
          ))}
        </div>
      </div>

      {/* 接下来：大奖赛预览 */}
      <div className="glass-morphism rounded-3xl p-6 border border-white/80 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-racing-red/5 rounded-full blur-2xl" />
        <div className="flex items-center justify-between mb-4 relative z-10">
           <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-racing-red shadow-[0_0_15px_rgba(225,29,72,0.3)]">
                <Calendar className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">下场赛事 Upcoming</span>
           </div>
           <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-full border border-slate-200">
             <div className="w-1.5 h-1.5 bg-racing-red rounded-full animate-pulse" />
             <span className="text-[10px] font-bold italic tracking-tight text-slate-700 tabular-nums">4天 12时 04分</span>
           </div>
        </div>
        <div className="flex justify-between items-end relative z-10">
           <div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight italic uppercase">新加坡大奖赛</h3>
              <p className="text-[11px] font-medium text-slate-400 mt-1 flex items-center gap-1.5">
                <Map className="w-3 h-3" /> 滨海湾街道赛道 · 练习赛 FP1
              </p>
           </div>
           <button className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl text-[11px] font-bold hover:bg-racing-red transition-all shadow-lg active:scale-95">
              进入大厅
           </button>
        </div>
      </div>

      {/* 金刚位导航 */}
      <div className="grid grid-cols-4 gap-y-8 gap-x-4 px-2">
        {[
          { label: '赛程表', color: '#3B82F6', icon: Calendar, view: 'races' },
          { label: '积分榜', color: '#F97316', icon: BarChart2, view: 'races' },
          { label: '车手库', color: '#8B5CF6', icon: Users, view: 'home' },
          { label: '装备库', color: '#06B6D4', icon: Shield, view: 'gear' },
          { label: '新手村', color: '#F59E0B', icon: Zap, view: 'gear' },
          { label: '预测王', color: '#10B981', icon: TrendingUp, view: 'community' },
          { label: '赛道库', color: '#F43F5E', icon: Map, view: 'races' },
          { label: '更多', color: '#64748B', icon: Menu, view: 'home' }
        ].map((item) => (
          <div 
            key={item.label} 
            className="flex flex-col items-center gap-2 group cursor-pointer"
            onClick={() => setView(item.view as any)}
          >
            <div 
              className="w-14 h-14 rounded-[1.25rem] border border-slate-100 shadow-premium bg-white flex items-center justify-center group-active:scale-95 transition-all relative overflow-hidden"
            >
               <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundColor: item.color }} />
               <item.icon className="w-5.5 h-5.5 transition-transform group-hover:scale-110 duration-300" style={{ color: item.color }} />
            </div>
            <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{item.label}</span>
          </div>
        ))}
      </div>

      {/* 实时比分/状态卡片 (如果有比赛) */}
      {MOCK_RACES.some(r => r.status === 'LIVE') && (
        <div className="px-1">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-sm font-black uppercase tracking-[0.1em] text-slate-800 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-racing-red rounded-full animate-pulse" />
              Live Now 实时赛况
            </h3>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-4 px-4">
            {MOCK_RACES.filter(r => r.status === 'LIVE').map(race => (
              <div key={race.id} className="min-w-[280px] h-32 glass-morphism rounded-3xl p-5 flex flex-col justify-between border-racing-red/20 border shadow-md cursor-pointer active:scale-[0.98] transition-transform">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight italic">{race.name}</h3>
                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{race.circuit}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">LAP 42/53</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                     <div className="flex items-center gap-1.5">
                        <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center ring-2 ring-white shadow-sm overflow-hidden">
                          <span className="text-[9px] font-black text-slate-900">NOR</span>
                        </div>
                        <div className="h-1 w-10 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: "65%" }}
                             className="h-full bg-racing-red" 
                           />
                        </div>
                     </div>
                     <span className="text-[10px] font-mono font-black text-slate-900">+1.248</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-racing-red/5 flex items-center justify-center border border-racing-red/10">
                    <TrendingUp className="w-4 h-4 text-racing-red" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 深度资讯列表 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black uppercase tracking-[0.1em] text-slate-800">深度头条 News</h3>
          <span className="text-[10px] font-bold text-slate-400">更多 <ChevronRight className="w-3 h-3 inline" /></span>
        </div>
        
        <div className="space-y-4">
          {MOCK_NEWS.map((item) => (
            <motion.div 
              key={item.id} 
              whileTap={{ scale: 0.98 }}
              className="flex gap-4 p-1 group cursor-pointer"
            >
              <div className="w-28 h-20 rounded-2xl overflow-hidden flex-none shadow-sm">
                <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex flex-col justify-between py-0.5">
                <h4 className="text-[13px] font-bold leading-snug line-clamp-2 group-hover:text-racing-red transition-colors text-slate-900">
                  {item.title}
                </h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-racing-red uppercase">{item.source}</span>
                    <span className="text-[9px] text-slate-500 font-medium">· {item.time}</span>
                  </div>
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="w-3 h-3 text-slate-400 hover:text-racing-red" />
                    <Share2 className="w-3 h-3 text-slate-400 hover:text-racing-red" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
