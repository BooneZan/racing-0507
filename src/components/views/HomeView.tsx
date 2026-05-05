import React from 'react';
import { motion } from 'motion/react';
import { Heart, Share2, Activity, Calendar, Clock, Map, Radio, ChevronRight } from 'lucide-react';
import { MOCK_NEWS, MOCK_RACES, MOCK_CAROUSEL } from '../../constants';
import { useApp } from '../../AppContext';

export default function HomeView() {
  const { setView, setRaceTab } = useApp();
  const liveRace = MOCK_RACES.find(r => r.status === 'LIVE');
  const upcomingRace = MOCK_RACES.find(r => r.status === 'UPCOMING') || MOCK_RACES[0];
  const isLive = Boolean(liveRace);
  const raceHub = liveRace || upcomingRace;

  return (
    <div className="space-y-7 pb-10">
      {/* 横向资讯轮播 */}
      <div className="overflow-x-auto no-scrollbar snap-x snap-mandatory">
        <div className="flex gap-4 pb-2">
          {MOCK_CAROUSEL.map((item, index) => (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setRaceTab(item.tags.includes('模拟赛车') ? 'news' : 'news');
                setView(item.tags.includes('模拟赛车') ? 'gear' : 'races');
              }}
              className="relative h-56 min-w-full snap-start rounded-3xl overflow-hidden group shadow-2xl border border-white/50 cursor-pointer"
              aria-label={item.title}
            >
              <img
                src={item.image}
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[3000ms] ease-out"
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent" />
              <div className="absolute top-5 right-5 text-[10px] font-black text-white/80 tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(MOCK_CAROUSEL.length).padStart(2, '0')}
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-2 mb-3">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-bold bg-white/10 backdrop-blur-md text-white px-2 py-0.5 rounded border border-white/20">
                      {tag === 'FEATURED' ? '专题' : tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold leading-tight text-white italic line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[10px] font-black text-white/60 mt-2 uppercase tracking-widest">{item.source} · {item.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 比赛日模块 */}
      <div className={`glass-morphism rounded-[1.75rem] p-4 border relative overflow-hidden ${isLive ? 'border-racing-red/20' : 'border-white/80'}`}>
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-racing-red/5 rounded-full blur-2xl" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl shadow-[0_0_15px_rgba(225,29,72,0.18)] ${isLive ? 'bg-racing-red' : 'bg-slate-900'}`}>
              {isLive ? <Radio className="w-3.5 h-3.5 text-white" /> : <Calendar className="w-3.5 h-3.5 text-white" />}
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">比赛日</p>
              <p className={`text-[9px] font-black italic tabular-nums ${isLive ? 'text-racing-red' : 'text-slate-500'}`}>
                {isLive ? '当前赛事 LIVE NOW' : '下场赛事 NEXT RACE'}
              </p>
            </div>
          </div>

          <div className={`rounded-full px-3 py-1.5 border ${isLive ? 'bg-racing-red/5 border-racing-red/10' : 'bg-slate-100 border-slate-200'}`}>
            <span className={`text-[9px] font-black italic ${isLive ? 'text-racing-red' : 'text-slate-500'}`}>
              {isLive ? 'LAP 42/53' : '4天12时'}
            </span>
          </div>
        </div>

        <div className="relative z-10 mt-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="truncate text-[17px] font-display font-black italic text-slate-900 uppercase">{raceHub?.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                <Map className="w-3 h-3 flex-none" />
                <span className="truncate">{raceHub?.circuit}</span>
              </p>
            </div>

            <button
              onClick={() => {
                setRaceTab(isLive ? 'live' : 'schedule');
                setView('races');
              }}
              className="shrink-0 rounded-full bg-slate-900 px-3.5 py-2.5 text-[10px] font-black text-white shadow-lg active:scale-95"
            >
              {isLive ? '直播' : '赛程'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4">
            {isLive ? (
              <>
                <MiniRaceStat label="圈数" value="42 / 53" />
                <MiniRaceStat label="领跑" value="L. Norris" />
                <MiniRaceStat label="差距" value="+1.248s" alert />
              </>
            ) : (
              <>
                <MiniRaceStat label="距离" value="4天12时" />
                <MiniRaceStat label="场次" value="FP1" />
                <MiniRaceStat label="时间" value="周五 19:30" />
              </>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-slate-400">
            {isLive ? <Activity className="w-3 h-3 text-racing-red" /> : <Clock className="w-3 h-3 text-slate-400" />}
            <span>{isLive ? '当前有比赛，只显示实时赛事信息' : `${raceHub?.date} · 当前无比赛，显示最近一场赛程`}</span>
          </div>
        </div>
      </div>

      {/* 深度资讯列表 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-black uppercase tracking-[0.1em] text-slate-800">深度头条 News</h3>
          <button
            onClick={() => {
              setRaceTab('news');
              setView('races');
            }}
            className="text-[10px] font-bold text-slate-400"
          >
            更多 <ChevronRight className="w-3 h-3 inline" />
          </button>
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

function MiniRaceStat({ label, value, alert = false }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className="rounded-2xl bg-white/75 border border-slate-100 px-3 py-2.5">
      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className={`mt-1 truncate text-[11px] font-black mono-data ${alert ? 'text-racing-red' : 'text-slate-900'}`}>{value}</p>
    </div>
  );
}
