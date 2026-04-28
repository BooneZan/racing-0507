import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, TrendingUp, Calendar, Zap, MessageSquare, ArrowRight, Activity, Trophy, RefreshCw, X, Search, Check, Heart, Share2 } from 'lucide-react';
import { useApp } from '../../AppContext';
import { MOCK_FOCUS_ENTITIES, MOCK_RACE_SERIES } from '../../constants';
import { RacingEntity } from '../../types';

const focusPoints: Record<string, string> = {
  'f1-ferrari': '217',
  'f1-redbull': '303',
  'f1-mclaren': '438',
  'dr-leclerc': '217',
  'dr-hamilton': '234',
  'dr-verstappen': '303',
  'dr-norris': '241',
  'dr-piastri': '197',
  'wec-toyota': '126',
  'wec-ferrari': '118',
  'fe-porsche': '156',
  'motogp-ducati': '289',
};

function getFocusRank(entity: RacingEntity) {
  return entity.recentRank?.match(/P\d+/)?.[0] || (entity.type === 'TEAM' ? 'TEAM' : 'P--');
}

function getFocusSeed(entity: RacingEntity) {
  return entity.name.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || entity.id;
}

function getFocusStats(entity: RacingEntity) {
  return [
    { value: getFocusRank(entity), label: 'RANK', icon: Trophy, color: 'text-amber-500' },
    { value: focusPoints[entity.id] || '--', label: 'PTS', icon: Star, color: 'text-blue-500' },
    { value: entity.type === 'TEAM' ? entity.founded || '--' : String(entity.championships), label: entity.type === 'TEAM' ? 'SINCE' : 'TITLES', icon: Activity, color: 'text-racing-red' }
  ];
}

function getFocusSocialItems(entity: RacingEntity) {
  const seed = getFocusSeed(entity);
  const targetLabel = entity.type === 'TEAM' ? '车队' : '车手';

  return [
    {
      user: `${seed}_Update`,
      text: `${entity.name} 专属关注区：只同步和这位${targetLabel}相关的新闻、临场动态与粉丝讨论。`,
      time: '刚刚',
      type: entity.type
    },
    {
      user: `${seed}_Club`,
      text: `${entity.name} 赛后评分正在升温，大家集中讨论节奏、策略窗口和关键回放。`,
      time: '12分钟前',
      type: 'FAN'
    }
  ];
}

function getFocusIntelItems(entity: RacingEntity) {
  const targetLabel = entity.type === 'TEAM' ? '车队' : '车手';

  return [
    { icon: MessageSquare, text: `${entity.name} 新闻流已同步：发布会、技术更新和相关社区热帖优先展示。`, time: '刚刚', color: 'bg-blue-500' },
    { icon: TrendingUp, text: `${entity.name} 热度趋势上升，${targetLabel}关注页会继续过滤无关车队与车手内容。`, time: '14分钟前', color: 'bg-purple-500' },
    { icon: Calendar, text: `${entity.name} 相关赛程提醒已加入主关注时间线。`, time: '3小时前', color: 'bg-green-500' }
  ];
}

export default function FocusView() {
  const { mainFocus, setMainFocus } = useApp();
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState<string>('f1');
  const [filterType, setFilterType] = useState<'TEAM' | 'DRIVER'>('TEAM');

  const filteredEntities = MOCK_FOCUS_ENTITIES.filter(e => 
    e.seriesId === selectedSeries && 
    (e.type === filterType)
  );

  const handleSelect = (entity: RacingEntity) => {
    setMainFocus(entity);
    setIsSelecting(false);
  };

  return (
    <div className="relative h-full">
      <AnimatePresence mode="wait">
        {!isSelecting ? (
          <motion.div 
            key="display"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="space-y-6 pt-2"
          >
            {/* 顶栏身份区 - 极简型 */}
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white shadow-md">
                      <img 
                        src={mainFocus.image} 
                        alt="" 
                        className="w-full h-full object-cover" 
                      />
                  </div>
                  <div 
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center border border-white shadow-sm"
                    style={{ backgroundColor: mainFocus.color }}
                  >
                  </div>
                </div>
                <div>
                   <h1 className="text-lg font-black tracking-tight uppercase italic text-slate-900 leading-none">{mainFocus.name}</h1>
                   <div className="flex items-center gap-2 mt-1">
                     <span className="text-[8px] font-black text-white px-1 py-0.5 bg-slate-900 rounded uppercase tracking-[0.2em]">Syncing</span>
                   </div>
                </div>
              </div>
              
              <button 
                onClick={() => setIsSelecting(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-racing-red transition-all active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Switch</span>
              </button>
            </div>

            {/* 紧凑详情卡片 */}
            <div className="px-2">
              <div className="bg-white rounded-2xl border border-slate-100 p-3 shadow-sm">
                <div className="flex divide-x divide-slate-100">
                  <div className="flex-1 px-2 space-y-0.5">
                    <p className="text-[7px] text-slate-400 font-bold uppercase tracking-widest">Achievements</p>
                    <p className="text-[10px] font-bold text-slate-900">{mainFocus.championships} Titles</p>
                  </div>
                  <div className="flex-1 px-2 space-y-0.5">
                    <p className="text-[7px] text-slate-400 font-bold uppercase tracking-widest">Current</p>
                    <p className="text-[10px] font-bold text-racing-red italic">{mainFocus.recentRank}</p>
                  </div>
                  <div className="flex-1 px-2 space-y-0.5">
                    <p className="text-[7px] text-slate-400 font-bold uppercase tracking-widest">Base</p>
                    <p className="text-[10px] font-bold text-slate-700 truncate">
                      {mainFocus.type === 'TEAM' ? mainFocus.headquarters?.split(',')[0] : mainFocus.nationality}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 数据仪表 - 极致紧凑 */}
            <div className="grid grid-cols-3 gap-3 px-2">
              {getFocusStats(mainFocus).map((stat, i) => (
                <div key={i} className="flex flex-col items-center gap-1 bg-white py-3 rounded-2xl border border-slate-100 shadow-sm">
                  <stat.icon className={`w-3.5 h-3.5 ${stat.color} opacity-80`} />
                  <span className="text-sm font-black italic text-slate-900 mono-data leading-none">{stat.value}</span>
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>


            {/* 社交动态 & 实时流 */}
            <div className="space-y-4 px-2">
              <div className="flex items-center justify-between px-4">
                 <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400">社区动态 Social Loop</h3>
                 <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-green-50 text-green-600 rounded-lg border border-green-100">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">Live</span>
                 </div>
              </div>
              <div className="space-y-4">
                {getFocusSocialItems(mainFocus).map((item, i) => (
                  <div key={i} className="p-6 bg-white rounded-[2.5rem] border border-slate-100 space-y-4 shadow-premium group cursor-pointer active:scale-[0.99] transition-all">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shadow-inner">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.user}`} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="text-[12px] font-black text-slate-900 block leading-none">{item.user}</span>
                            <span className="text-[10px] text-slate-400 font-bold tracking-tight mt-1.5 block leading-none">{item.time}</span>
                          </div>
                       </div>
                       <span className={`text-[8px] px-2.5 py-1 rounded-lg font-black tracking-widest ${item.type === 'TEAM' ? 'bg-racing-red text-white' : 'bg-slate-100 text-slate-500 uppercase'}`}>{item.type}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{item.text}</p>
                    <div className="flex items-center gap-8 pt-4 border-t border-slate-50">
                        <div className="flex items-center gap-2 text-slate-300 hover:text-racing-red transition-colors cursor-pointer">
                          <Heart className="w-4 h-4" />
                          <span className="text-[11px] font-bold">1.2k</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-300 hover:text-slate-600 transition-colors cursor-pointer">
                          <MessageSquare className="w-4 h-4" />
                          <span className="text-[11px] font-bold">84</span>
                        </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 情报流 */}
            <div className="space-y-4 px-2 pb-16">
              <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 px-4">情报速达 Internal Intel</h3>
              <div className="space-y-4">
                {getFocusIntelItems(mainFocus).map((item, i) => (
                  <div key={i} className="flex gap-6 p-6 bg-white rounded-[2rem] border border-slate-100 group hover:border-slate-300 transition-all shadow-premium">
                    <div className={`w-14 h-14 rounded-3xl flex items-center justify-center flex-none shadow-xl ${item.color} text-white`}>
                      <item.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[12px] text-slate-700 leading-relaxed font-bold">{item.text}</p>
                      <span className="text-[10px] text-slate-400 font-bold mt-2.5 block tracking-widest uppercase">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* 选择模式 - 专用页面 */
          <motion.div 
            key="selection"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="absolute inset-x-[-24px] inset-y-[-24px] z-50 bg-slate-50 flex flex-col pt-14 overflow-hidden"
          >
            <div className="px-10 flex items-center justify-between mb-10">
               <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Follow My Focus</h3>
                  <p className="text-sm font-medium text-slate-400 mt-1">选择您当前最关注的车队或车手</p>
               </div>
               <button onClick={() => setIsSelecting(false)} className="w-14 h-14 bg-white rounded-[1.5rem] border border-slate-200 shadow-premium flex items-center justify-center active:scale-90 transition-all">
                  <X className="w-7 h-7 text-slate-500" />
               </button>
            </div>

            {/* 步骤 1: 赛事系列选择 */}
            <div className="px-10 mb-10">
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center text-[10px] font-black shadow-lg">01</div>
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">选择赛事分类 / Select Series</p>
               </div>
               <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 -mx-2 px-2">
                  {MOCK_RACE_SERIES.map(series => (
                    <button 
                      key={series.id}
                      onClick={() => setSelectedSeries(series.id)}
                      className={`group flex flex-col items-center gap-3 min-w-[100px] p-6 rounded-[2.5rem] border transition-all duration-300 ${selectedSeries === series.id ? 'bg-white border-slate-900 shadow-2xl scale-105 -translate-y-1' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black italic text-xl transition-colors ${selectedSeries === series.id ? 'bg-slate-900 text-white' : 'bg-slate-50'}`}>
                        {series.logo}
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-tight ${selectedSeries === series.id ? 'text-slate-900' : 'text-slate-400'}`}>{series.name}</span>
                    </button>
                  ))}
               </div>
            </div>

            {/* 步骤 2: 目标选择 */}
            <div className="px-10 mb-4 border-t border-slate-100 pt-10 flex-1 flex flex-col bg-white rounded-t-[3rem] shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.05)]">
               <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-racing-red text-white flex items-center justify-center text-[10px] font-black shadow-lg">02</div>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">追踪目标 / Choose Target</p>
                  </div>
                  <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1">
                    {[
                      { id: 'TEAM', label: '车队' },
                      { id: 'DRIVER', label: '车手' }
                    ].map(type => (
                      <button 
                        key={type.id}
                        onClick={() => setFilterType(type.id as any)}
                        className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === type.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto no-scrollbar pb-32 space-y-4">
                  {filteredEntities.length > 0 ? filteredEntities.map(entity => (
                    <button 
                      key={entity.id}
                      onClick={() => handleSelect(entity)}
                      className={`flex items-center gap-6 p-5 rounded-[2.5rem] border transition-all active:scale-[0.97] group ${mainFocus.id === entity.id ? 'bg-white border-racing-red shadow-2xl ring-1 ring-racing-red/20' : 'bg-white border-slate-100 hover:border-slate-300'}`}
                    >
                       <div className="w-20 h-20 rounded-[1.75rem] overflow-hidden shadow-inner bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform">
                          <img src={entity.image} className="w-full h-full object-cover" alt="" />
                       </div>
                       <div className="flex-1 text-left">
                          <h4 className="text-lg font-black text-slate-900 tracking-tight italic uppercase">{entity.name}</h4>
                          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entity.color }} />
                             Verified {entity.type} Entity
                          </div>
                       </div>
                       <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${mainFocus.id === entity.id ? 'bg-racing-red text-white shadow-lg shadow-racing-red/40' : 'bg-slate-50 text-slate-300 group-hover:bg-slate-100'}`}>
                          {mainFocus.id === entity.id ? <Check className="w-7 h-7" /> : <ArrowRight className="w-6 h-6" />}
                       </div>
                    </button>
                  )) : (
                    <div className="py-20 text-center bg-white rounded-[3rem] border border-dashed border-slate-200">
                       <Search className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                       <p className="text-sm font-bold text-slate-400">目前暂无该分类的同步目标</p>
                    </div>
                  )}
               </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 px-10 py-8 bg-white/80 backdrop-blur-xl border-t border-slate-100 flex items-center justify-between z-10">
                <span className="text-xs font-bold text-slate-400">实时同步您的专属竞速情报库</span>
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-full">
                  <Zap className="w-3 h-3 text-white" />
                  <span className="text-[9px] font-black text-white uppercase tracking-widest">Active Sync</span>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
