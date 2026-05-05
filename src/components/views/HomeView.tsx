import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Heart, Share2, Calendar, BarChart2, Users, Shield, Map, Menu, ChevronRight, Newspaper, PlayCircle, BookOpen, Trophy } from 'lucide-react';
import { MOCK_NEWS, MOCK_RACES, MOCK_CAROUSEL, MOCK_NEWS_CHANNELS, MOCK_RACE_SERIES } from '../../constants';
import { AppView, RaceTab, useApp } from '../../AppContext';

export default function HomeView() {
  const { setView, setRaceTab, setActiveRaceSeries } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const liveRace = MOCK_RACES.find(r => r.status === 'LIVE');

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
           <button
             onClick={() => {
               setRaceTab('schedule');
               setView('races');
             }}
             className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl text-[11px] font-bold hover:bg-racing-red transition-all shadow-lg active:scale-95"
           >
              进入大厅
           </button>
        </div>
      </div>

      {/* 金刚位导航 */}
      <div className="grid grid-cols-4 gap-y-8 gap-x-4 px-2">
        {[
          { label: '新闻中心', color: '#EF4444', icon: Newspaper, view: 'races', raceTab: 'news' },
          { label: '赛程赛果', color: '#3B82F6', icon: Calendar, view: 'races', raceTab: 'schedule' },
          { label: '积分排行', color: '#F97316', icon: BarChart2, view: 'races', raceTab: 'standings' },
          { label: '车手车队', color: '#8B5CF6', icon: Users, view: 'races', raceTab: 'data' },
          { label: '视频图库', color: '#14B8A6', icon: PlayCircle, view: 'races', raceTab: 'news' },
          { label: '赛事百科', color: '#64748B', icon: BookOpen, view: 'races', raceTab: 'data' },
          { label: '模拟专区', color: '#06B6D4', icon: Shield, view: 'gear' },
          { label: '社区评分', color: '#F59E0B', icon: Menu, view: 'community' }
        ].map((item) => (
          <div 
            key={item.label} 
            className="flex flex-col items-center gap-2 group cursor-pointer"
            onClick={() => {
              if (item.raceTab) setRaceTab(item.raceTab as RaceTab);
              setView(item.view as AppView);
            }}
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

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black uppercase tracking-[0.1em] text-slate-800">新闻中心 Newsroom</h3>
          <button
            onClick={() => {
              setRaceTab('news');
              setView('races');
            }}
            className="text-[10px] font-bold text-slate-400"
          >
            全部 <ChevronRight className="w-3 h-3 inline" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {MOCK_NEWS_CHANNELS.map(channel => (
            <button
              key={channel.id}
              onClick={() => {
                setRaceTab('news');
                setView('races');
              }}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm text-left active:scale-[0.98] transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] font-black text-slate-400 uppercase">{channel.count}</span>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: channel.accent }} />
              </div>
              <h4 className="text-[12px] font-black text-slate-900">{channel.label}</h4>
              <p className="text-[9px] text-slate-500 leading-relaxed mt-1 line-clamp-2">{channel.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black uppercase tracking-[0.1em] text-slate-800">赛事矩阵 Series</h3>
          <Trophy className="w-4 h-4 text-slate-300" />
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2">
          {MOCK_RACE_SERIES.map(series => (
            <button
              key={series.id}
              onClick={() => {
                setActiveRaceSeries(series.id);
                setRaceTab('news');
                setView('races');
              }}
              className="min-w-[132px] rounded-2xl bg-white border border-slate-100 shadow-sm p-4 text-left active:scale-95 transition-all"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center text-[9px] font-black italic mb-4">
                {series.logo}
              </div>
              <h4 className="text-[12px] font-black text-slate-900 truncate">{series.name}</h4>
              <p className="text-[9px] text-slate-400 font-bold mt-1">{series.region} · {series.level}</p>
            </button>
          ))}
        </div>
      </div>

      {/* 实时比分/状态卡片 (如果有比赛) */}
      {liveRace && (
        <div className="px-1">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-sm font-black uppercase tracking-[0.1em] text-slate-800 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-racing-red rounded-full animate-pulse" />
              Live Now 实时赛况
            </h3>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </div>
          <div
            onClick={() => {
              setRaceTab('schedule');
              setView('races');
            }}
            className="glass-morphism rounded-3xl p-5 border-racing-red/20 border shadow-md cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center justify-between gap-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[9px] font-mono font-bold text-racing-red bg-racing-red/5 px-2 py-1 rounded-full border border-racing-red/10">LIVE</span>
                  <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">LAP 42/53</span>
                </div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight italic truncate">{liveRace.name}</h3>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">{liveRace.circuit} · 进入赛事页查看完整实时中心</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-racing-red/5 flex items-center justify-center border border-racing-red/10 flex-none">
                <ArrowRight className="w-4 h-4 text-racing-red" />
              </div>
            </div>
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
          {MOCK_NEWS.slice(0, 6).map((item) => (
            <motion.div 
              key={item.id} 
              whileTap={{ scale: 0.98 }}
              className="flex gap-4 p-1 group cursor-pointer"
            >
              <div className="w-28 h-20 rounded-2xl overflow-hidden flex-none shadow-sm">
                <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex flex-col justify-between py-0.5 min-w-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[8px] font-black text-racing-red uppercase">{item.category || item.tags[0]}</span>
                    <span className="text-[8px] font-bold text-slate-400">{item.time}</span>
                  </div>
                <h4 className="text-[13px] font-bold leading-snug line-clamp-2 group-hover:text-racing-red transition-colors text-slate-900">
                  {item.title}
                </h4>
                  {item.summary && (
                    <p className="text-[9px] text-slate-500 leading-relaxed line-clamp-1 mt-1">{item.summary}</p>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-racing-red uppercase">{item.source}</span>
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
