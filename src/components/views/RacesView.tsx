import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Timer, Map, Layers, ChevronRight, Activity, BarChart3, Clock, Flag, Award, Settings, Search, Database, Globe, Users } from 'lucide-react';
import { MOCK_RACES, MOCK_STANDINGS, MOCK_RACE_SERIES, MOCK_NEWS, MOCK_TEAMS, MOCK_FOCUS_ENTITIES } from '../../constants';
import { useApp } from '../../AppContext';

export default function RacesView() {
  const [activeSeries, setActiveSeries] = useState('f1');
  const [focusNotice, setFocusNotice] = useState('');
  const { raceTab: activeTab, setRaceTab: setActiveTab, setMainFocus } = useApp();
  
  const liveRace = MOCK_RACES.find(r => r.status === 'LIVE' && r.seriesId === activeSeries);
  const filteredRaces = MOCK_RACES.filter(r => r.seriesId === activeSeries);
  const seriesInfo = MOCK_RACE_SERIES.find(s => s.id === activeSeries);

  const setFocusEntity = (entityName: string, type: 'TEAM' | 'DRIVER') => {
    const target = MOCK_FOCUS_ENTITIES.find(entity => {
      const entityNameLower = entity.name.toLowerCase();
      const sourceNameLower = entityName.toLowerCase();
      return entity.seriesId === activeSeries &&
        entity.type === type &&
        (entityNameLower.includes(sourceNameLower) || sourceNameLower.includes(entityNameLower) || entityNameLower.split(' ').some(part => part.length > 2 && sourceNameLower.includes(part)));
    });

    if (!target) return;
    setMainFocus(target);
    setFocusNotice(`${target.name} 已设为主关注`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 赛事系列切换 - 精美卡片式设计 */}
      <div className="mx-[-24px] px-6 py-6 bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl shadow-inner max-w-full overflow-x-auto no-scrollbar">
          {MOCK_RACE_SERIES.map((series) => {
            const isActive = activeSeries === series.id;
            return (
              <button 
                key={series.id} 
                onClick={() => setActiveSeries(series.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-[1.25rem] text-[11px] font-black uppercase tracking-widest transition-all ${isActive ? 'bg-white text-slate-900 shadow-premium scale-105' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] italic ${isActive ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-400'}`}>
                  {series.logo}
                </span>
                <span>{series.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 实时比赛中心 (仅在有 LIVE 状态时显示) */}
      {liveRace ? (
        <div className="relative h-80 glass-morphism rounded-3xl overflow-hidden border border-white/80 p-8 flex flex-col justify-between shadow-2xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-racing-red/5 blur-3xl rounded-full" />
          <div className="flex items-center justify-between relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] font-bold text-racing-red uppercase tracking-[0.25em] bg-racing-red/10 px-3 py-1 rounded-full border border-racing-red/20 shadow-sm">
                  直播中心 Live
                </span>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 rounded-full border border-green-100">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] font-bold text-green-700 uppercase tracking-widest">已连接 Connected</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold tracking-tighter text-slate-900 uppercase italic leading-none">{liveRace.name}</h2>
              <p className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5 mt-2 uppercase tracking-wide">
                <Map className="w-3 h-3" /> {liveRace.circuit}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 relative z-10 my-4">
             <div className="bg-slate-50/50 backdrop-blur-md rounded-2xl p-4 border border-slate-200">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-2">环境 Conditions</p>
                <div className="flex items-center gap-2">
                   <Clock className="w-3.5 h-3.5 text-blue-500" />
                   <span className="text-[11px] font-bold text-slate-900 mono-data">干地 · 28.4°C · 气温 25.1°C</span>
                </div>
             </div>
             <div className="bg-slate-50/50 backdrop-blur-md rounded-2xl p-4 border border-slate-200">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-2">进度 Progress</p>
                <div className="flex items-center gap-2">
                   <div className="w-3 h-3 bg-racing-red rounded-sm shadow-[0_0_8px_rgba(225,29,72,0.4)]" />
                   <span className="text-[11px] font-bold text-slate-900 uppercase tracking-tight">正赛进行中 · 第 42/53 圈</span>
                </div>
             </div>
          </div>

          <div className="flex items-center justify-between relative z-10 bg-slate-900 mx-[-32px] mb-[-32px] px-8 py-5 border-t border-white/10">
            <div className="flex items-center gap-6">
               <div>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">P1 领跑者</p>
                  <p className="text-[13px] font-bold text-white italic uppercase italic">L. Norris <span className="text-slate-500 font-sans not-italic text-[10px] ml-1">(MCL)</span></p>
               </div>
               <div className="w-px h-8 bg-white/10" />
               <div>
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">差距 Gap</p>
                  <p className="text-[13px] font-mono font-bold text-racing-red">+1.248 <span className="text-[10px] text-slate-500">秒</span></p>
               </div>
            </div>
            <button className="w-12 h-12 rounded-2xl bg-racing-red border border-white/20 shadow-lg flex items-center justify-center text-white active:scale-90 transition-all font-black">
              <Activity className="w-6 h-6" />
            </button>
          </div>
        </div>
      ) : (
        /* 非比赛日的 Banner */
        <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col justify-end">
           <div className="absolute top-6 left-6 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No Live Sessions</span>
           </div>
           <div>
              <p className="text-[10px] font-black text-racing-red uppercase tracking-[0.3em] mb-2">{activeSeries} Series Info</p>
              <h2 className="text-2xl font-bold text-white">{seriesInfo?.name}</h2>
              <p className="text-xs text-white/60 mt-1 max-w-[240px] leading-relaxed truncate">{seriesInfo?.description}</p>
           </div>
           <Globe className="absolute right-[-10%] top-[-10%] w-48 h-48 text-white/5 pointer-events-none" />
        </div>
      )}

      {/* 功能子菜单 */}
      <div className="flex p-1 bg-slate-200/50 rounded-2xl border border-slate-200 shadow-sm">
        {[
          { id: 'schedule', label: '赛程表', icon: Calendar },
          { id: 'standings', label: '积分榜', icon: BarChart3 },
          { id: 'news', label: '动态', icon: Flag },
          { id: 'data', label: '资料', icon: Database },
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === tab.id ? 'bg-white text-racing-red shadow-sm' : 'text-slate-500'}`}
          >
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {focusNotice && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between px-4 py-3 rounded-2xl bg-racing-red/5 border border-racing-red/10"
        >
          <span className="text-[11px] font-black text-racing-red tracking-wide">{focusNotice}</span>
          <button onClick={() => setFocusNotice('')} className="text-[10px] font-bold text-slate-400">
            知道了
          </button>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div 
          key={activeTab + activeSeries}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-6"
        >
          {activeTab === 'schedule' && (
            <div className="space-y-4">
              {filteredRaces.length > 0 ? (
                filteredRaces.map(race => (
                  <div key={race.id} className="glass-morphism rounded-2xl p-4 flex items-center gap-4 group cursor-pointer active:opacity-80 transition-all border border-black/5">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center">
                        <span className="text-[9px] font-bold text-slate-500 uppercase leading-none">SEP</span>
                        <span className="text-base font-bold leading-none mt-1 text-slate-900">15</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="text-sm font-bold text-slate-900">{race.name}</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                          <Map className="w-3 h-3" /> {race.circuit}
                        </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                ))
              ) : (
                <div className="py-20 text-center space-y-3 opacity-30">
                   <Calendar className="w-12 h-12 mx-auto text-slate-400" />
                   <p className="text-xs font-bold text-slate-500">暂无近期赛程</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'standings' && (
            <div className="space-y-3">
              {MOCK_STANDINGS.map((entry) => {
                const team = MOCK_TEAMS.find(t => t.name.includes(entry.team) || entry.team.includes(t.name));
                return (
                  <div key={entry.driver} className="glass-morphism rounded-2xl p-4 flex items-center gap-5 border border-white/80 group active:scale-[0.99] transition-all">
                    <span className={`w-6 text-center text-sm font-display font-black italic tabular-nums ${entry.position <= 3 ? 'text-racing-red' : 'text-slate-300'}`}>
                      {entry.position.toString().padStart(2, '0')}
                    </span>
                    <div 
                      className="w-1.5 h-10 rounded-full" 
                      style={{ backgroundColor: team?.color || '#CBD5E1' }}
                    />
                    <div className="flex-1">
                        <h4 className="text-[13px] font-black text-slate-900 uppercase tracking-tight italic">{entry.driver}</h4>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{entry.team}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[13px] font-black text-slate-900 mono-data">{entry.points} <span className="text-[9px] text-slate-400 font-sans uppercase">pts</span></p>
                        <button
                          onClick={() => setFocusEntity(entry.driver, 'DRIVER')}
                          className="mt-1 text-[8px] font-black text-racing-red uppercase tracking-widest"
                        >
                          设为主关注
                        </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-4">
               {MOCK_NEWS.filter(n => n.tags.includes(activeSeries.toUpperCase()) || n.tags.includes('F1')).map(news => (
                 <div key={news.id} className="flex gap-4 group">
                    <div className="w-24 h-16 rounded-xl overflow-hidden flex-none">
                       <img src={news.image} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex flex-col justify-between">
                       <h4 className="text-xs font-bold line-clamp-2 leading-snug">{news.title}</h4>
                       <p className="text-[9px] text-gray-500 font-bold uppercase">{news.source} · {news.time}</p>
                    </div>
                 </div>
               ))}
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-6">
               <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'teams', label: '车队巡礼', icon: Flag },
                    { id: 'tracks', label: '赛道解析', icon: Map },
                  ].map(item => (
                    <div key={item.id} className="glass-morphism h-24 rounded-2xl border border-black/5 p-4 flex flex-col justify-between active:scale-95 transition-all cursor-pointer">
                       <item.icon className="w-5 h-5 text-slate-400" />
                       <span className="text-xs font-bold text-slate-600">{item.label}</span>
                    </div>
                  ))}
               </div>

               <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-1">当前大奖赛赛道：蒙扎</h3>
                  <div className="glass-morphism rounded-3xl overflow-hidden border border-black/5 bg-white/50">
                     <div className="h-40 bg-slate-200 relative">
                        <img src="https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-40 mix-blend-multiply" alt="" />
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                           <Map className="w-full h-full text-slate-400/20 stroke-[1]" />
                        </div>
                     </div>
                        <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-12 relative z-10">
                           <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Track Length</p>
                              <p className="text-[15px] font-black text-slate-900 mono-data">5.793 <span className="text-[10px] font-sans text-slate-400">km</span></p>
                           </div>
                           <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Turns Count</p>
                              <p className="text-[15px] font-black text-slate-900 mono-data">11 <span className="text-[10px] font-sans text-slate-400 uppercase tracking-widest font-black ml-1">(4L, 7R)</span></p>
                           </div>
                           <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Race Distance</p>
                              <p className="text-[15px] font-black text-slate-900 mono-data">53 <span className="text-[10px] font-sans text-slate-400 ml-1">LAPS (306 km)</span></p>
                           </div>
                           <div>
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Lap Record</p>
                              <p className="text-[15px] font-black italic text-racing-red mono-data">1:21.046</p>
                           </div>
                        </div>
                  </div>
               </div>

               <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-1">全车队数据库</h3>
                  <div className="space-y-2">
                     {MOCK_TEAMS.map(team => (
                        <div key={team.id} className="glass-morphism rounded-2xl p-4 border border-black/5 flex items-center gap-4">
                           <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xs shadow-inner" style={{ backgroundColor: team.color + '15', color: team.color, border: `1px solid ${team.color}20` }}>
                              {team.logo}
                           </div>
                           <div className="flex-1">
                              <h4 className="text-xs font-bold text-slate-900">{team.name}</h4>
                              <p className="text-[9px] text-slate-500 mt-0.5">{team.base} · {team.championships}个冠军</p>
                           </div>
                           <button
                             onClick={() => setFocusEntity(team.name, 'TEAM')}
                             className="px-2 py-1 rounded-lg bg-racing-red/5 text-[8px] font-black text-racing-red uppercase tracking-widest"
                           >
                             关注
                           </button>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
