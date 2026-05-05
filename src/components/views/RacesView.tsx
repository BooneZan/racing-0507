import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Map, ChevronRight, Activity, BarChart3, Clock, Flag, Database, Globe, Newspaper, Camera, PlayCircle, BookOpen } from 'lucide-react';
import { MOCK_RACES, MOCK_RACE_SERIES, MOCK_NEWS, MOCK_TEAMS, MOCK_FOCUS_ENTITIES, MOCK_NEWS_CHANNELS, MOCK_SERIES_HUBS, MOCK_SERIES_STANDINGS } from '../../constants';
import { useApp } from '../../AppContext';

const getCompactSeriesLabel = (seriesId: string, name: string) => {
  const labels: Record<string, string> = {
    f1: 'F1',
    wec: 'WEC',
    motogp: 'MotoGP',
    indycar: 'IndyCar',
    nascar: 'NASCAR',
    fe: 'FE',
    imsa: 'IMSA',
    wrc: 'WRC',
  };

  return labels[seriesId] || name;
};

export default function RacesView() {
  const [activeNewsChannel, setActiveNewsChannel] = useState('all');
  const [focusNotice, setFocusNotice] = useState('');
  const { raceTab: activeTab, setRaceTab: setActiveTab, setMainFocus, activeRaceSeries: activeSeries, setActiveRaceSeries: setActiveSeries } = useApp();
  
  const liveRace = MOCK_RACES.find(r => r.status === 'LIVE' && r.seriesId === activeSeries);
  const filteredRaces = MOCK_RACES.filter(r => r.seriesId === activeSeries);
  const seriesInfo = MOCK_RACE_SERIES.find(s => s.id === activeSeries);
  const seriesHub = MOCK_SERIES_HUBS.find(hub => hub.seriesId === activeSeries) || MOCK_SERIES_HUBS[0];
  const seriesStanding = MOCK_SERIES_STANDINGS.find(group => group.seriesId === activeSeries) || MOCK_SERIES_STANDINGS[0];
  const primaryRace = filteredRaces.find(race => race.status !== 'FINISHED') || filteredRaces[0];
  const seriesNews = useMemo(() => {
    const seriesTag = activeSeries.toUpperCase();
    return MOCK_NEWS.filter(news => {
      const matchesSeries = news.tags.some(tag => tag.toUpperCase() === seriesTag || tag.toLowerCase() === activeSeries);
      const matchesChannel = activeNewsChannel === 'all' || news.tags.includes(activeNewsChannel) || news.category === MOCK_NEWS_CHANNELS.find(channel => channel.id === activeNewsChannel)?.label;
      return matchesSeries && matchesChannel;
    });
  }, [activeNewsChannel, activeSeries]);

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
                onClick={() => {
                  setActiveSeries(series.id);
                  setActiveNewsChannel('all');
                }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-[1.25rem] text-[11px] font-black uppercase tracking-widest transition-all ${isActive ? 'bg-white text-slate-900 shadow-premium scale-105' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-none ${isActive ? 'bg-racing-red' : 'bg-slate-300'}`} />
                <span>{getCompactSeriesLabel(series.id, series.name)}</span>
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
        <div className="relative h-52 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col justify-end overflow-hidden">
           <div className="absolute top-6 left-6 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No Live Sessions</span>
           </div>
           <div>
              <p className="text-[10px] font-black text-racing-red uppercase tracking-[0.3em] mb-2">{activeSeries} Series Info</p>
              <h2 className="text-2xl font-bold text-white">{seriesInfo?.name}</h2>
              <p className="text-xs text-white/60 mt-1 max-w-[280px] leading-relaxed">{seriesHub.slogan}</p>
              <div className="flex gap-2 mt-4">
                {[seriesInfo?.region, seriesInfo?.level].filter(Boolean).map(item => (
                  <span key={item} className="text-[9px] font-black text-white/70 bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
                    {item}
                  </span>
                ))}
              </div>
           </div>
           <Globe className="absolute right-[-10%] top-[-10%] w-48 h-48 text-white/5 pointer-events-none" />
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: '新闻', value: '快讯 / 深度', icon: Newspaper },
          { label: '多媒体', value: '图片 / 视频', icon: Camera },
          { label: '基础库', value: '规则 / 车队', icon: BookOpen },
        ].map(item => (
          <button
            key={item.label}
            onClick={() => setActiveTab(item.label === '基础库' ? 'data' : 'news')}
            className="glass-morphism rounded-2xl border border-white/80 p-3 text-left active:scale-95 transition-all"
          >
            <item.icon className="w-4 h-4 text-racing-red mb-3" />
            <p className="text-[10px] font-black text-slate-900">{item.label}</p>
            <p className="text-[8px] font-bold text-slate-400 mt-0.5">{item.value}</p>
          </button>
        ))}
      </div>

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
            <div className="space-y-5">
              <div className="space-y-3">
              {seriesStanding.drivers.map((entry) => {
                const team = MOCK_TEAMS.find(t => t.name.includes(entry.team) || entry.team.includes(t.name));
                const hasFocusEntity = MOCK_FOCUS_ENTITIES.some(entity => entity.seriesId === activeSeries && entity.type === 'DRIVER' && (entity.name.includes(entry.driver.split(' ').at(-1) || entry.driver) || entry.driver.includes(entity.name)));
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
                        {hasFocusEntity && (
                          <button
                            onClick={() => setFocusEntity(entry.driver, 'DRIVER')}
                            className="mt-1 text-[8px] font-black text-racing-red uppercase tracking-widest"
                          >
                            设为主关注
                          </button>
                        )}
                    </div>
                  </div>
                );
              })}
              </div>

              <div className="glass-morphism rounded-3xl p-5 border border-white/80">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">车队 / 厂队榜</h3>
                  <BarChart3 className="w-4 h-4 text-slate-400" />
                </div>
                <div className="space-y-3">
                  {seriesStanding.teams.map(team => (
                    <div key={team.team} className="flex items-center gap-3">
                      <span className="w-6 text-[11px] font-black italic text-slate-300 tabular-nums">{team.position.toString().padStart(2, '0')}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-black text-slate-800 truncate">{team.team}</p>
                      </div>
                      <span className="text-[11px] font-black mono-data text-slate-900">{team.points}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-5">
               <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
                 {[{ id: 'all', label: '全部' }, ...MOCK_NEWS_CHANNELS].map(channel => (
                   <button
                     key={channel.id}
                     onClick={() => setActiveNewsChannel(channel.id)}
                     className={`px-4 py-2 rounded-full text-[10px] font-black whitespace-nowrap border transition-all ${
                       activeNewsChannel === channel.id
                         ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                         : 'bg-white text-slate-500 border-slate-200'
                     }`}
                   >
                     {channel.label}
                   </button>
                 ))}
               </div>

               <div className="grid grid-cols-2 gap-3">
                 {MOCK_NEWS_CHANNELS.slice(0, 4).map(channel => (
                   <div key={channel.id} className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm">
                     <div className="flex items-center justify-between mb-3">
                       <div className="w-2 h-2 rounded-full" style={{ backgroundColor: channel.accent }} />
                       <span className="text-[8px] font-black text-slate-400 uppercase">{channel.count}</span>
                     </div>
                     <h4 className="text-[12px] font-black text-slate-900">{channel.label}</h4>
                     <p className="text-[9px] leading-relaxed text-slate-500 mt-1 line-clamp-2">{channel.description}</p>
                   </div>
                 ))}
               </div>

               <div className="space-y-4">
               {(seriesNews.length ? seriesNews : MOCK_NEWS.filter(news => news.tags.includes('F1'))).map(news => (
                 <div key={news.id} className="flex gap-4 group glass-morphism rounded-2xl p-3 border border-white/80">
                    <div className="w-24 h-16 rounded-xl overflow-hidden flex-none">
                       <img src={news.image} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex flex-col justify-between min-w-0">
                       <div>
                         <div className="flex items-center gap-2 mb-1">
                           <span className="text-[8px] font-black text-racing-red uppercase">{news.category || '快讯'}</span>
                           <span className="text-[8px] text-slate-400 font-bold">{news.time}</span>
                         </div>
                         <h4 className="text-xs font-bold line-clamp-2 leading-snug text-slate-900">{news.title}</h4>
                       </div>
                       <p className="text-[9px] text-gray-500 font-bold uppercase">{news.source}</p>
                    </div>
                 </div>
               ))}
               </div>

               <div className="glass-morphism rounded-3xl p-5 border border-white/80">
                 <div className="flex items-center justify-between mb-4">
                   <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">图片 / 视频 / 直播</h3>
                   <PlayCircle className="w-4 h-4 text-racing-red" />
                 </div>
                 <div className="space-y-3">
                   {seriesHub.media.map(item => (
                     <div key={item.title} className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center text-[8px] font-black">
                         {item.type}
                       </div>
                       <div className="flex-1 min-w-0">
                         <p className="text-[11px] font-black text-slate-900 truncate">{item.title}</p>
                         <p className="text-[9px] font-bold text-slate-400 mt-0.5">{item.meta}</p>
                       </div>
                       <ChevronRight className="w-4 h-4 text-slate-300" />
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="space-y-6">
               <div className="grid grid-cols-2 gap-3">
                  {seriesHub.basics.map(item => (
                    <div key={item.label} className="glass-morphism rounded-2xl border border-black/5 p-4 min-h-24 flex flex-col justify-between">
                       <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{item.label}</span>
                       <span className="text-[12px] font-black text-slate-800 leading-snug mt-3">{item.value}</span>
                    </div>
                  ))}
               </div>

               {primaryRace?.trackDetail && (
                 <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-1">当前赛道资料：{primaryRace.circuit}</h3>
                    <div className="glass-morphism rounded-3xl overflow-hidden border border-black/5 bg-white/50">
                       <div className="h-36 bg-slate-200 relative">
                          <img src="https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-40 mix-blend-multiply" alt="" />
                          <div className="absolute inset-0 flex items-center justify-center p-8">
                             <Map className="w-full h-full text-slate-400/20 stroke-[1]" />
                          </div>
                       </div>
                       <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-8 relative z-10">
                          <div>
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Length</p>
                             <p className="text-[15px] font-black text-slate-900 mono-data">{primaryRace.trackDetail.length}</p>
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Turns / Stage</p>
                             <p className="text-[15px] font-black text-slate-900 mono-data">{primaryRace.trackDetail.turns}</p>
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Race Format</p>
                             <p className="text-[15px] font-black text-slate-900 mono-data">{primaryRace.trackDetail.laps || 'Time'} <span className="text-[10px] font-sans text-slate-400">{primaryRace.trackDetail.laps ? 'LAPS' : 'LIMIT'}</span></p>
                          </div>
                          <div>
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Record</p>
                             <p className="text-[15px] font-black italic text-racing-red mono-data">{primaryRace.trackDetail.record.time}</p>
                          </div>
                       </div>
                    </div>
                 </div>
               )}

               <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-1">基础信息入口</h3>
                  <div className="space-y-3">
                     {seriesHub.guideCards.map(card => (
                        <div key={card.title} className="glass-morphism rounded-2xl p-4 border border-black/5 flex gap-4">
                           <div className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-none">
                              <BookOpen className="w-4 h-4" />
                           </div>
                           <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-xs font-black text-slate-900">{card.title}</h4>
                                <span className="text-[8px] font-black text-racing-red bg-racing-red/5 px-2 py-0.5 rounded-full">{card.meta}</span>
                              </div>
                              <p className="text-[10px] text-slate-500 leading-relaxed">{card.description}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {activeSeries === 'f1' && (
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
               )}
            </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
