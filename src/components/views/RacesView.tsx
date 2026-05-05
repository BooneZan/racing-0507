import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ArrowLeft, BarChart3, Calendar, Camera, ChevronRight, Clock, Database, Flag, Globe, Map, MessageCircle, Newspaper, PlayCircle, Share2, Star, Ticket, Trophy, Users } from 'lucide-react';
import {
  MOCK_DRIVER_RATINGS,
  MOCK_FOCUS_ENTITIES,
  MOCK_LIVE_UPDATES,
  MOCK_NEWS,
  MOCK_PHOTO_GALLERIES,
  MOCK_RACES,
  MOCK_RACE_SERIES,
  MOCK_RESULT_PACKS,
  MOCK_STANDINGS,
  MOCK_TEAMS,
  MOCK_VIDEO_ITEMS,
} from '../../constants';
import { RaceTab, useApp } from '../../AppContext';
import EntityMark from '../EntityMark';

const years = ['2026', '2025', '2024'];
const shareTargets = ['Facebook', 'X', 'WhatsApp', 'LinkedIn', 'Pinterest', 'Viber'];
const resultTabs = [
  { id: 'race', label: '正赛' },
  { id: 'qualifying', label: '排位' },
  { id: 'sprint', label: '冲刺' },
  { id: 'fastest', label: '最快圈' },
  { id: 'pit', label: '维修站' },
  { id: 'tires', label: '轮胎' },
] as const;

type ResultTab = typeof resultTabs[number]['id'];
type DataSection = 'drivers' | 'teams' | 'ratings' | 'basics';
type NewsMode = 'articles' | 'videos' | 'photos';

export default function RacesView() {
  const [activeSeries, setActiveSeries] = useState('f1');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedRaceId, setSelectedRaceId] = useState<string | null>(null);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [activeNewsFilter, setActiveNewsFilter] = useState('全部');
  const [newsMode, setNewsMode] = useState<NewsMode>('articles');
  const [videoFilter, setVideoFilter] = useState('全部');
  const [resultTab, setResultTab] = useState<ResultTab>('race');
  const [standingsMode, setStandingsMode] = useState<'drivers' | 'teams'>('drivers');
  const [liveSort, setLiveSort] = useState<'new' | 'lap'>('new');
  const [activeDataSection, setActiveDataSection] = useState<DataSection>('drivers');
  const [focusNotice, setFocusNotice] = useState('');
  const { raceTab: activeTab, setRaceTab: setActiveTab, setMainFocus } = useApp();

  const liveRace = MOCK_RACES.find(race => race.status === 'LIVE' && race.seriesId === activeSeries);
  const filteredRaces = MOCK_RACES.filter(race => race.seriesId === activeSeries);
  const primaryRace = filteredRaces.find(race => race.status !== 'FINISHED') || filteredRaces[0];
  const selectedRace = filteredRaces.find(race => race.id === selectedRaceId) || primaryRace;
  const seriesInfo = MOCK_RACE_SERIES.find(series => series.id === activeSeries);
  const seriesEntities = MOCK_FOCUS_ENTITIES.filter(entity => entity.seriesId === activeSeries);
  const activeDrivers = seriesEntities.filter(entity => entity.type === 'DRIVER');
  const activeTeams = activeSeries === 'f1'
    ? MOCK_TEAMS
    : seriesEntities.filter(entity => entity.type === 'TEAM').map(entity => ({
      id: entity.id,
      name: entity.name,
      logo: entity.name.split(' ').map(part => part[0]).join('').slice(0, 3).toUpperCase(),
      base: entity.headquarters || '资料待补充',
      drivers: [],
      championships: entity.championships,
      color: entity.color,
      carImage: entity.image,
    }));

  const seriesNews = useMemo(() => {
    const seriesTag = activeSeries.toUpperCase();
    return MOCK_NEWS.filter(news => news.tags.some(tag => tag.toUpperCase() === seriesTag));
  }, [activeSeries]);

  const newsFilters = ['全部', ...Array.from(new Set(seriesNews.map(news => news.category || '快讯')))];
  const visibleNews = activeNewsFilter === '全部' ? seriesNews : seriesNews.filter(news => (news.category || '快讯') === activeNewsFilter);
  const selectedNews = MOCK_NEWS.find(news => news.id === selectedNewsId);
  const relatedNews = MOCK_NEWS.filter(news => news.id !== selectedNews?.id && news.tags.some(tag => selectedNews?.tags.includes(tag))).slice(0, 2);
  const videos = MOCK_VIDEO_ITEMS.filter(item => item.seriesId === activeSeries || activeSeries === 'f1');
  const galleries = MOCK_PHOTO_GALLERIES.filter(item => item.seriesId === activeSeries || activeSeries === 'f1');
  const videoFilters = ['全部', 'Driver', 'Team', 'Event', 'Location', 'Date'];
  const resultPack = MOCK_RESULT_PACKS.find(pack => pack.raceId === selectedRace?.id) || MOCK_RESULT_PACKS.find(pack => pack.raceId === 'f1-italy');
  const resultRows = resultPack?.tabs[resultTab] || [];
  const liveUpdates = MOCK_LIVE_UPDATES
    .filter(update => update.seriesId === activeSeries || activeSeries === 'f1')
    .slice()
    .sort((a, b) => liveSort === 'new' ? b.time.localeCompare(a.time) : b.lap.localeCompare(a.lap));
  const ratings = MOCK_DRIVER_RATINGS.filter(rating => rating.seriesId === activeSeries || activeSeries === 'f1');
  const driverStandingRows = activeSeries === 'f1'
    ? MOCK_STANDINGS
    : activeDrivers.map((driver, index) => ({
      position: index + 1,
      driver: driver.name,
      team: activeTeams[0]?.name || seriesInfo?.name || activeSeries,
      points: 120 - index * 14,
      trend: index === 0 ? 'up' : 'steady' as const
    }));

  const switchSeries = (seriesId: string) => {
    setActiveSeries(seriesId);
    setSelectedRaceId(null);
    setSelectedNewsId(null);
    setActiveNewsFilter('全部');
    setNewsMode('articles');
    setResultTab('race');
    setActiveDataSection('drivers');
  };

  const setFocusEntity = (entityName: string, type: 'TEAM' | 'DRIVER') => {
    const sourceNameLower = entityName.toLowerCase();
    const target = MOCK_FOCUS_ENTITIES.find(entity => {
      const entityNameLower = entity.name.toLowerCase();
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
      <div className="mx-[-24px] px-6 py-6 bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl shadow-inner max-w-full overflow-x-auto no-scrollbar">
          {MOCK_RACE_SERIES.map(series => {
            const isActive = activeSeries === series.id;
            return (
              <button
                key={series.id}
                onClick={() => switchSeries(series.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-[1.25rem] text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${isActive ? 'bg-white text-slate-900 shadow-premium scale-105' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <span className={`w-5 h-5 rounded-lg flex items-center justify-center text-[9px] italic ${isActive ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-400'}`}>
                  {series.logo}
                </span>
                <span>{series.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {liveRace ? (
        <div className="relative glass-morphism rounded-3xl overflow-hidden border border-white/80 p-7 flex flex-col gap-6 shadow-2xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-racing-red/5 blur-3xl rounded-full" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-bold text-racing-red uppercase tracking-[0.25em] bg-racing-red/10 px-3 py-1 rounded-full border border-racing-red/20 shadow-sm">直播中心 Live</span>
              <span className="text-[9px] font-bold text-green-700 uppercase tracking-widest bg-green-50 px-2.5 py-1 rounded-full border border-green-100">已连接</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter text-slate-900 uppercase italic leading-none">{liveRace.name}</h2>
            <p className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5 mt-2 uppercase tracking-wide">
              <Map className="w-3 h-3" /> {liveRace.circuit}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 relative z-10">
            <InfoTile label="环境" value="干地 · 28.4°C · 气温 25.1°C" icon={Clock} />
            <InfoTile label="进度" value="正赛进行中 · 第 42/53 圈" icon={Activity} />
          </div>
          <button
            onClick={() => setActiveTab('live')}
            className="relative z-10 bg-slate-900 text-white rounded-2xl px-5 py-4 flex items-center justify-between active:scale-[0.98] transition-all"
          >
            <div className="text-left">
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Live Text</p>
              <p className="text-[13px] font-black italic">逐圈文字更新、进站、调查、无线电</p>
            </div>
            <Activity className="w-5 h-5 text-racing-red" />
          </button>
        </div>
      ) : (
        <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 border border-white/10 shadow-xl flex flex-col justify-end overflow-hidden">
          <div className="absolute top-6 left-6 flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No Live Sessions</span>
          </div>
          <p className="text-[10px] font-black text-racing-red uppercase tracking-[0.3em] mb-2">{activeSeries} Series Info</p>
          <h2 className="text-2xl font-bold text-white">{seriesInfo?.name}</h2>
          <p className="text-xs text-white/60 mt-1 max-w-[260px] leading-relaxed">{seriesInfo?.description}</p>
          <Globe className="absolute right-[-10%] top-[-10%] w-48 h-48 text-white/5 pointer-events-none" />
        </div>
      )}

      <div className="flex gap-1 p-1 bg-slate-200/50 rounded-2xl border border-slate-200 shadow-sm">
        {[
          { id: 'news', label: '动态', icon: Newspaper },
          { id: 'schedule', label: '赛程', icon: Calendar },
          { id: 'results', label: '结果', icon: Trophy },
          { id: 'standings', label: '积分', icon: BarChart3 },
          { id: 'live', label: '直播', icon: MessageCircle },
          { id: 'data', label: '资料', icon: Database },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as RaceTab)}
            className={`flex-1 min-w-0 py-3 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-1 ${activeTab === tab.id ? 'bg-white text-racing-red shadow-sm' : 'text-slate-500'}`}
          >
            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      {focusNotice && (
        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between px-4 py-3 rounded-2xl bg-racing-red/5 border border-racing-red/10">
          <span className="text-[11px] font-black text-racing-red tracking-wide">{focusNotice}</span>
          <button onClick={() => setFocusNotice('')} className="text-[10px] font-bold text-slate-400">知道了</button>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div key={activeTab + activeSeries} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
          {activeTab === 'news' && (
            <section className="space-y-5">
              {selectedNews ? (
                <ArticleDetail news={selectedNews} related={relatedNews} onBack={() => setSelectedNewsId(null)} />
              ) : (
                <>
                  <Segmented
                    value={newsMode}
                    items={[
                      { id: 'articles', label: '新闻/深度' },
                      { id: 'videos', label: '视频' },
                      { id: 'photos', label: '图片库' },
                    ]}
                    onChange={value => setNewsMode(value as NewsMode)}
                  />

                  {newsMode === 'articles' && (
                    <div className="space-y-4">
                      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
                        {newsFilters.map(filter => (
                          <button key={filter} onClick={() => setActiveNewsFilter(filter)} className={`px-4 py-2 rounded-full text-[10px] font-black whitespace-nowrap border transition-all ${activeNewsFilter === filter ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200'}`}>
                            {filter}
                          </button>
                        ))}
                      </div>
                      {(visibleNews.length ? visibleNews : seriesNews).map(news => (
                        <button key={news.id} onClick={() => setSelectedNewsId(news.id)} className="w-full flex gap-4 group glass-morphism rounded-2xl p-3 border border-white/80 text-left active:scale-[0.99] transition-all">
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
                              {news.summary && <p className="text-[9px] text-slate-500 line-clamp-1 mt-1">{news.summary}</p>}
                            </div>
                            <p className="text-[9px] text-gray-500 font-bold uppercase">{news.source}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {newsMode === 'videos' && (
                    <div className="space-y-4">
                      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
                        {videoFilters.map(filter => (
                          <button key={filter} onClick={() => setVideoFilter(filter)} className={`px-4 py-2 rounded-full text-[10px] font-black whitespace-nowrap border ${videoFilter === filter ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200'}`}>
                            {filter}
                          </button>
                        ))}
                      </div>
                      {videos.map(video => (
                        <div key={video.id} className="glass-morphism rounded-2xl p-4 border border-white/80 flex gap-4">
                          <div className="w-24 h-16 rounded-xl bg-slate-900 flex items-center justify-center flex-none">
                            <PlayCircle className="w-7 h-7 text-white" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[8px] font-black text-racing-red">{video.type}</span>
                              <span className="text-[8px] font-bold text-slate-400">{video.duration}</span>
                            </div>
                            <h4 className="text-xs font-black text-slate-900 line-clamp-2">{video.title}</h4>
                            <p className="text-[9px] text-slate-500 mt-1 line-clamp-1">{video.driver} · {video.team} · {video.event}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {newsMode === 'photos' && (
                    <div className="space-y-4">
                      {galleries.map(gallery => (
                        <div key={gallery.id} className="glass-morphism rounded-3xl overflow-hidden border border-white/80">
                          <div className="h-36 relative">
                            <img src={gallery.cover} className="w-full h-full object-cover" alt="" />
                            <div className="absolute top-3 right-3 bg-slate-950/70 text-white text-[9px] font-black px-2 py-1 rounded-full">{gallery.count} 张</div>
                          </div>
                          <div className="p-4">
                            <h4 className="text-sm font-black text-slate-900">{gallery.title}</h4>
                            <p className="text-[10px] text-slate-500 font-bold mt-1">{gallery.event} · {gallery.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {activeTab === 'schedule' && (
            <section className="space-y-5">
              <HeaderWithYears title={`${seriesInfo?.name || activeSeries} ${selectedYear} Schedule`} selectedYear={selectedYear} onYear={setSelectedYear} />
              <div className="space-y-4">
                {(filteredRaces.length ? filteredRaces : [primaryRace]).filter(Boolean).map(race => {
                  const isOpen = selectedRaceId === race!.id;
                  return (
                    <div key={race!.id} className="glass-morphism rounded-2xl border border-black/5 overflow-hidden">
                      <button onClick={() => setSelectedRaceId(isOpen ? null : race!.id)} className="w-full p-4 flex items-center gap-4 group active:opacity-80 transition-all text-left">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center">
                          <span className="text-[9px] font-bold text-slate-500 uppercase leading-none">{race!.date.split('.')[0] || 'SEP'}</span>
                          <span className="text-base font-bold leading-none mt-1 text-slate-900">{race!.date.split('.')[1]?.split(' ')[0] || '15'}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-900 truncate">{race!.name}</h4>
                          <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1"><Map className="w-3 h-3" /> {race!.circuit}</p>
                        </div>
                        <Ticket className="w-4 h-4 text-slate-300" />
                        <ChevronRight className={`w-4 h-4 text-slate-300 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 space-y-3">
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">显示为本地时间 · Tickets 入口可扩展</p>
                          {(race!.sessions.length ? race!.sessions : [{ id: 'tbc', name: '赛程待确认', time: race!.date, status: race!.status }]).map(session => (
                            <div key={session.id} className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
                              <div>
                                <p className="text-[11px] font-black text-slate-800">{session.name}</p>
                                <p className="text-[9px] font-bold text-slate-400 mt-0.5">{session.time}</p>
                              </div>
                              <span className="text-[9px] font-black text-racing-red">{session.result || session.status}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === 'results' && (
            <section className="space-y-5">
              <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
                {filteredRaces.map(race => (
                  <button key={race.id} onClick={() => setSelectedRaceId(race.id)} className={`px-4 py-2 rounded-full text-[10px] font-black whitespace-nowrap border ${selectedRace?.id === race.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200'}`}>
                    {race.name.replace('2024 ', '')}
                  </button>
                ))}
              </div>
              <Segmented value={resultTab} items={resultTabs.map(tab => ({ id: tab.id, label: tab.label }))} onChange={value => setResultTab(value as ResultTab)} />
              <div className="glass-morphism rounded-3xl p-4 border border-white/80 overflow-hidden">
                <div className="flex items-center justify-between mb-4 px-1">
                  <h3 className="text-xs font-black text-slate-900">{selectedRace?.name || '比赛结果'}</h3>
                  <span className="text-[9px] font-black text-slate-400">{resultTabs.find(tab => tab.id === resultTab)?.label}</span>
                </div>
                <div className="space-y-2">
                  {(resultRows.length ? resultRows : [{ pos: '-', driver: '暂无此项结果', team: seriesInfo?.name || activeSeries, laps: '-', time: '-', avg: '-', stops: '-', points: '-', chassis: '-', engine: '-', reason: '等待数据' }]).map(row => (
                    <div key={`${row.pos}-${row.driver}-${row.time}`} className="rounded-2xl bg-white border border-slate-100 p-3">
                      <div className="flex items-center gap-3">
                        <span className="w-6 text-center text-sm font-black italic text-racing-red">{row.pos}</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-black text-slate-900 truncate">{row.driver}</p>
                          <p className="text-[9px] font-bold text-slate-400 truncate">{row.team} · {row.chassis} / {row.engine}</p>
                        </div>
                        <span className="text-[11px] font-black mono-data text-slate-900">{row.time}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 mt-3 text-center">
                        <MiniStat label="圈数" value={row.laps} />
                        <MiniStat label="均速" value={row.avg} />
                        <MiniStat label="进站" value={row.stops} />
                        <MiniStat label="积分" value={row.points} />
                      </div>
                      {row.reason && <p className="text-[9px] font-bold text-slate-400 mt-2">备注：{row.reason}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activeTab === 'standings' && (
            <section className="space-y-5">
              <HeaderWithYears title={`${seriesInfo?.name || activeSeries} ${selectedYear} Standings`} selectedYear={selectedYear} onYear={setSelectedYear} />
              <Segmented value={standingsMode} items={[{ id: 'drivers', label: 'Drivers' }, { id: 'teams', label: 'Teams' }]} onChange={value => setStandingsMode(value as 'drivers' | 'teams')} />
              <div className="space-y-3">
                {standingsMode === 'drivers' ? (driverStandingRows.length ? driverStandingRows : MOCK_STANDINGS).map(entry => (
                  <StandingRow key={entry.driver} position={entry.position} name={entry.driver} meta={entry.team} points={entry.points} onFocus={() => setFocusEntity(entry.driver, 'DRIVER')} />
                )) : activeTeams.map((team, index) => (
                  <StandingRow key={team.id} position={index + 1} name={team.name} meta={team.base} points={420 - index * 38} onFocus={() => setFocusEntity(team.name, 'TEAM')} />
                ))}
              </div>
              <div className="glass-morphism rounded-2xl p-4 border border-white/80">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">历史赛季入口</p>
                <div className="flex gap-2">
                  {years.map(year => (
                    <button key={year} onClick={() => setSelectedYear(year)} className="flex-1 rounded-xl bg-white border border-slate-100 py-2 text-[10px] font-black text-slate-600">{year}</button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activeTab === 'live' && (
            <section className="space-y-5">
              <div className="glass-morphism rounded-3xl p-5 border border-white/80">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Live Standings</h3>
                  <Activity className="w-4 h-4 text-racing-red" />
                </div>
                <div className="space-y-2">
                  {(driverStandingRows.length ? driverStandingRows : MOCK_STANDINGS).slice(0, 3).map(entry => (
                    <div key={entry.driver} className="flex items-center justify-between rounded-xl bg-white border border-slate-100 px-3 py-2">
                      <p className="text-[11px] font-black text-slate-900">P{entry.position} {entry.driver}</p>
                      <span className="text-[9px] font-black text-slate-400">{entry.team}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Live Text</h3>
                <button onClick={() => setLiveSort(liveSort === 'new' ? 'lap' : 'new')} className="text-[10px] font-black text-racing-red">{liveSort === 'new' ? '按圈数' : '按时间'}</button>
              </div>
              <div className="space-y-3">
                {liveUpdates.map(update => (
                  <div key={update.id} className="glass-morphism rounded-2xl p-4 border border-white/80">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-black text-racing-red">{update.lap}</span>
                        <span className="text-[9px] font-black text-slate-400">{update.time}</span>
                        <span className="text-[8px] font-black bg-slate-900 text-white px-2 py-0.5 rounded-full">{update.type}</span>
                      </div>
                      <Share2 className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <p className="text-[12px] leading-relaxed font-medium text-slate-700">{update.text}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'data' && (
            <section className="space-y-5">
              <Segmented value={activeDataSection} items={[{ id: 'drivers', label: '车手' }, { id: 'teams', label: '车队' }, { id: 'ratings', label: '评分' }, { id: 'basics', label: '百科' }]} onChange={value => setActiveDataSection(value as DataSection)} />
              {activeDataSection === 'drivers' && (
                <div className="space-y-3">
                  {(activeDrivers.length ? activeDrivers : MOCK_FOCUS_ENTITIES.filter(entity => entity.type === 'DRIVER').slice(0, 4)).map(driver => (
                    <div key={driver.id} className="glass-morphism rounded-2xl p-4 border border-white/80 flex items-center gap-4">
                      <EntityMark entity={driver} size="md" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-slate-900">{driver.name}</h4>
                        <p className="text-[9px] text-slate-500 mt-0.5">国籍 {driver.nationality || '待补'} · 生日 {driver.dob || '待补'}</p>
                      </div>
                      <button onClick={() => setFocusEntity(driver.name, 'DRIVER')} className="px-2 py-1 rounded-lg bg-racing-red/5 text-[8px] font-black text-racing-red">关注</button>
                    </div>
                  ))}
                </div>
              )}
              {activeDataSection === 'teams' && (
                <div className="space-y-3">
                  {(activeTeams.length ? activeTeams : MOCK_TEAMS).map(team => (
                    <div key={team.id} className="glass-morphism rounded-2xl p-4 border border-white/80 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xs shadow-inner" style={{ backgroundColor: team.color + '15', color: team.color, border: `1px solid ${team.color}20` }}>{team.logo}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-slate-900">{team.name}</h4>
                        <p className="text-[9px] text-slate-500 mt-0.5">{team.base} · {team.drivers.length ? team.drivers.join(' / ') : '阵容待补充'}</p>
                      </div>
                      <button onClick={() => setFocusEntity(team.name, 'TEAM')} className="px-2 py-1 rounded-lg bg-racing-red/5 text-[8px] font-black text-racing-red">关注</button>
                    </div>
                  ))}
                </div>
              )}
              {activeDataSection === 'ratings' && (
                <div className="space-y-3">
                  {ratings.map(rating => (
                    <div key={`${rating.seriesId}-${rating.driver}`} className="glass-morphism rounded-2xl p-4 border border-white/80 flex items-center gap-4">
                      <span className="w-8 text-center text-lg font-black italic text-racing-red">{rating.rank}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-slate-900">{rating.driver}</h4>
                        <p className="text-[9px] text-slate-500 mt-0.5">{rating.team} · {rating.votes} 人评分</p>
                      </div>
                      <div className="flex items-center gap-1 text-racing-red">
                        <Star className="w-4 h-4 fill-racing-red/20" />
                        <span className="text-sm font-black mono-data">{rating.readerScore}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {activeDataSection === 'basics' && (
                <div className="space-y-4">
                  <div className="glass-morphism rounded-3xl overflow-hidden border border-black/5 bg-white/50">
                    <div className="h-36 bg-slate-200 relative">
                      <img src="https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-40 mix-blend-multiply" alt="" />
                      <div className="absolute inset-0 flex items-center justify-center p-8"><Map className="w-full h-full text-slate-400/20 stroke-[1]" /></div>
                    </div>
                    <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-8">
                      <MiniStat label="赛道长度" value={primaryRace?.trackDetail?.length || '待补'} />
                      <MiniStat label="弯角 / 赛段" value={`${primaryRace?.trackDetail?.turns || '-'} `} />
                      <MiniStat label="比赛圈数" value={primaryRace?.trackDetail?.laps ? `${primaryRace.trackDetail.laps}` : '计时制'} />
                      <MiniStat label="圈速纪录" value={primaryRace?.trackDetail?.record.time || '待补'} />
                    </div>
                  </div>
                  {[
                    { title: '规则入口', text: '赛制、排位、冲刺赛、积分、黄旗、安全车和处罚解释。' },
                    { title: '车手/车队历史年份', text: '资料区后续可按年份切换车号、阵容、赛车型号和国籍。' },
                    { title: '数据维度', text: '结果页已预留最快圈、进站、轮胎历史、底盘/引擎和退赛原因。' },
                  ].map(item => (
                    <div key={item.title} className="glass-morphism rounded-2xl p-4 border border-white/80">
                      <h4 className="text-xs font-black text-slate-900">{item.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed mt-1">{item.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function InfoTile({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="bg-slate-50/50 backdrop-blur-md rounded-2xl p-4 border border-slate-200">
      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-2">{label}</p>
      <div className="flex items-center gap-2">
        <Icon className="w-3.5 h-3.5 text-blue-500" />
        <span className="text-[11px] font-bold text-slate-900 mono-data">{value}</span>
      </div>
    </div>
  );
}

function Segmented({ value, items, onChange }: { value: string; items: Array<{ id: string; label: string }>; onChange: (value: string) => void }) {
  return (
    <div className="flex p-1 bg-slate-200/50 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto no-scrollbar">
      {items.map(item => (
        <button key={item.id} onClick={() => onChange(item.id)} className={`flex-1 min-w-[76px] py-2.5 rounded-xl text-[11px] font-black transition-all ${value === item.id ? 'bg-white text-racing-red shadow-sm' : 'text-slate-500'}`}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

function HeaderWithYears({ title, selectedYear, onYear }: { title: string; selectedYear: string; onYear: (year: string) => void }) {
  return (
    <div className="glass-morphism rounded-2xl p-4 border border-white/80">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-black text-slate-900">{title}</h3>
        <Calendar className="w-4 h-4 text-racing-red" />
      </div>
      <div className="flex gap-2">
        {years.map(year => (
          <button key={year} onClick={() => onYear(year)} className={`flex-1 rounded-xl py-2 text-[10px] font-black border ${selectedYear === year ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-100'}`}>
            {year}
          </button>
        ))}
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2">
      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-[11px] font-black text-slate-900 mt-1 mono-data truncate">{value}</p>
    </div>
  );
}

function StandingRow({ position, name, meta, points, onFocus }: { key?: React.Key; position: number; name: string; meta: string; points: number; onFocus: () => void }) {
  return (
    <div className="glass-morphism rounded-2xl p-4 flex items-center gap-5 border border-white/80 group active:scale-[0.99] transition-all">
      <span className={`w-6 text-center text-sm font-display font-black italic tabular-nums ${position <= 3 ? 'text-racing-red' : 'text-slate-300'}`}>{position.toString().padStart(2, '0')}</span>
      <div className="flex-1 min-w-0">
        <h4 className="text-[13px] font-black text-slate-900 uppercase tracking-tight italic truncate">{name}</h4>
        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest truncate">{meta}</p>
      </div>
      <div className="text-right">
        <p className="text-[13px] font-black text-slate-900 mono-data">{points} <span className="text-[9px] text-slate-400 font-sans uppercase">pts</span></p>
        <button onClick={onFocus} className="mt-1 text-[8px] font-black text-racing-red uppercase tracking-widest">设为主关注</button>
      </div>
    </div>
  );
}

function ArticleDetail({ news, related, onBack }: { news: typeof MOCK_NEWS[number]; related: typeof MOCK_NEWS; onBack: () => void }) {
  return (
    <div className="space-y-5">
      <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-black text-slate-500 active:text-racing-red">
        <ArrowLeft className="w-4 h-4" /> 返回动态
      </button>
      <div className="glass-morphism rounded-3xl overflow-hidden border border-white/80 shadow-premium">
        <div className="h-44 relative">
          <img src={news.image} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <div className="flex gap-2 mb-2">
              <span className="text-[9px] font-black bg-racing-red text-white px-2 py-1 rounded-full">{news.category || '快讯'}</span>
              <span className="text-[9px] font-black bg-white/15 text-white px-2 py-1 rounded-full">{news.source}</span>
            </div>
            <h3 className="text-xl font-black text-white leading-tight">{news.title}</h3>
          </div>
        </div>
        <div className="p-5 space-y-5">
          <p className="text-[13px] leading-relaxed text-slate-600 font-medium">{news.summary || '这条动态已关联到当前赛事和资料库。'}</p>
          <div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">分享 / 复制链接</p>
            <div className="grid grid-cols-3 gap-2">
              {shareTargets.map(target => (
                <button key={target} className="rounded-xl bg-slate-100 text-slate-500 text-[9px] font-black px-2 py-2">{target}</button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            {[
              { title: '核心看点', text: '把比赛节奏、技术变化和争议点放在一起看，用户能更快理解这条新闻为什么重要。' },
              { title: '趋势判断', text: '后续可以继续关联赛程、结果、积分和社区评分，形成持续追踪。' },
            ].map(section => (
              <div key={section.title} className="rounded-2xl bg-white border border-slate-100 p-4">
                <h4 className="text-xs font-black text-slate-900">{section.title}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed mt-1">{section.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 px-1">推荐相关阅读</h3>
          {related.map(item => (
            <div key={item.id} className="glass-morphism rounded-2xl p-4 border border-white/80">
              <h4 className="text-xs font-black text-slate-900 line-clamp-2">{item.title}</h4>
              <p className="text-[9px] font-bold text-slate-400 mt-1">{item.source} · {item.time}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
