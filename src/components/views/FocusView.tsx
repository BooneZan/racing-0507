import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, TrendingUp, Calendar, Zap, MessageSquare, ArrowRight, ArrowLeft, Activity, Trophy, RefreshCw, X, Search, Check, Heart, Share2, Bookmark, Newspaper } from 'lucide-react';
import { useApp } from '../../AppContext';
import { MOCK_FOCUS_ENTITIES, MOCK_NEWS, MOCK_RACES, MOCK_RACE_SERIES } from '../../constants';
import { RacingEntity } from '../../types';
import EntityMark from '../EntityMark';
import CommentThread, { type ThreadCommentSeed } from '../CommentThread';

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

const focusKeywordMap: Record<string, string[]> = {
  'f1-ferrari': ['ferrari', '法拉利', '勒克莱尔', 'leclerc'],
  'dr-leclerc': ['ferrari', '法拉利', '勒克莱尔', 'leclerc'],
  'dr-hamilton': ['ferrari', '法拉利', 'hamilton', '汉密尔顿'],
  'f1-redbull': ['red bull', '红牛', 'verstappen', '维斯塔潘'],
  'dr-verstappen': ['red bull', '红牛', 'verstappen', '维斯塔潘'],
  'f1-mclaren': ['mclaren', '迈凯伦', 'norris', 'piastri'],
  'dr-norris': ['mclaren', '迈凯伦', 'norris', '诺里斯'],
  'dr-piastri': ['mclaren', '迈凯伦', 'piastri', '皮亚斯特里'],
  'motogp-ducati': ['motogp', 'ducati', '杜卡迪'],
  'motogp-bagnaia': ['motogp', 'bagnaia', 'ducati'],
  'wec-toyota': ['wec', 'toyota', '耐力'],
  'wec-ferrari': ['wec', 'ferrari', '法拉利', '耐力'],
};

function getFocusNews(entity: RacingEntity) {
  const baseKeywords = [
    entity.name.toLowerCase(),
    entity.seriesId.toLowerCase(),
    ...entity.name.toLowerCase().split(' ').filter(part => part.length > 2),
    ...(focusKeywordMap[entity.id] || [])
  ];

  const matched = MOCK_NEWS.filter(news => {
    const text = `${news.title} ${news.summary || ''} ${news.tags.join(' ')}`.toLowerCase();
    return baseKeywords.some(keyword => text.includes(keyword.toLowerCase()));
  });

  return (matched.length ? matched : MOCK_NEWS.filter(news => news.tags.some(tag => tag.toLowerCase() === entity.seriesId.toLowerCase()))).slice(0, 3);
}

function buildFocusNewsComments(entity: RacingEntity, news: typeof MOCK_NEWS[number]): ThreadCommentSeed[] {
  const targetLabel = entity.type === 'TEAM' ? '车队' : '车手';

  return [
    {
      user: `${getFocusSeed(entity)}_Club`,
      role: '主关注',
      text: `这条和 ${entity.name} 相关，适合继续补${targetLabel}视角的战术、车况和赛后评价。`,
      time: '11分钟前',
      likes: 21,
    },
    {
      user: 'FocusReader',
      role: news.category || '资讯',
      text: '主关注详情页这样看更清楚，不会混进其他车队和车手的内容。',
      time: '26分钟前',
      likes: 14,
    },
  ];
}

export default function FocusView() {
  const { mainFocus, setMainFocus, setView, setRaceTab, openRoute, toggleSavedItem, isSavedItem } = useApp();
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState<string>('f1');
  const [filterType, setFilterType] = useState<'TEAM' | 'DRIVER'>('TEAM');
  const [selectedFocusNews, setSelectedFocusNews] = useState<typeof MOCK_NEWS[number] | null>(null);
  const [focusToast, setFocusToast] = useState('');
  const [likedSocial, setLikedSocial] = useState<string[]>([]);
  const [commentedSocial, setCommentedSocial] = useState<string[]>([]);
  const [selectedSocialIndex, setSelectedSocialIndex] = useState<number | null>(null);

  const filteredEntities = MOCK_FOCUS_ENTITIES.filter(e => 
    e.seriesId === selectedSeries && 
    (e.type === filterType)
  );
  const focusNews = getFocusNews(mainFocus);
  const focusRaces = MOCK_RACES.filter(race => race.seriesId === mainFocus.seriesId).slice(0, 2);
  const focusSocialItems = getFocusSocialItems(mainFocus);
  const selectedSocialItem = selectedSocialIndex === null ? null : focusSocialItems[selectedSocialIndex];

  const showFocusToast = (message: string) => {
    setFocusToast(message);
    window.setTimeout(() => setFocusToast(''), 1500);
  };

  const handleSelect = (entity: RacingEntity) => {
    setMainFocus(entity);
    setIsSelecting(false);
    showFocusToast(`${entity.name} 已设为主关注`);
  };

  const saveFocusNews = (news: typeof MOCK_NEWS[number]) => {
    toggleSavedItem({
      id: `news-${news.id}`,
      title: news.title,
      type: 'news',
      meta: `${mainFocus.name} · ${news.source}`
    });
  };

  const shareFocusNews = (news: typeof MOCK_NEWS[number]) => {
    void navigator.clipboard?.writeText(`INTAKE RACING · ${mainFocus.name} · ${news.title}`);
    showFocusToast('分享链接已准备好');
  };

  const toggleSocialLike = (itemKey: string) => {
    setLikedSocial(previous => previous.includes(itemKey) ? previous.filter(id => id !== itemKey) : [...previous, itemKey]);
  };

  const markSocialComment = (itemKey: string) => {
    setCommentedSocial(previous => previous.includes(itemKey) ? previous : [...previous, itemKey]);
    showFocusToast('已同步到社区讨论');
  };

  if (selectedFocusNews) {
    return (
      <div className="space-y-5 pb-10">
        <button
          onClick={() => setSelectedFocusNews(null)}
          className="flex items-center gap-2 text-[11px] font-black text-slate-500 active:text-racing-red"
        >
          <ArrowLeft className="w-4 h-4" /> 返回主关注
        </button>

        <div className="glass-morphism rounded-[2rem] overflow-hidden border border-white/80 shadow-premium">
          <div className="h-52 relative">
            <img src={selectedFocusNews.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-[9px] font-black bg-racing-red text-white px-2 py-1 rounded-full">主关注</span>
                <span className="text-[9px] font-black bg-white/15 text-white px-2 py-1 rounded-full">{mainFocus.name}</span>
                <span className="text-[9px] font-black bg-white/15 text-white px-2 py-1 rounded-full">{selectedFocusNews.time}</span>
              </div>
              <h2 className="text-[22px] font-display font-black italic text-white leading-tight">{selectedFocusNews.title}</h2>
            </div>
          </div>

          <div className="p-5 space-y-5">
            <p className="text-[13px] font-bold leading-relaxed text-slate-600">
              {selectedFocusNews.summary || `这条内容只从 ${mainFocus.name} 的主关注流里进入，保持关注页只看自己关心的车队或车手。`}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => saveFocusNews(selectedFocusNews)}
                className={`h-12 rounded-2xl border flex items-center justify-center gap-2 text-[11px] font-black active:scale-[0.98] ${isSavedItem(`news-${selectedFocusNews.id}`) ? 'bg-racing-red/5 border-racing-red/10 text-racing-red' : 'bg-white border-slate-100 text-slate-600'}`}
              >
                <Bookmark className="w-4 h-4" />
                {isSavedItem(`news-${selectedFocusNews.id}`) ? '已收藏' : '收藏'}
              </button>
              <button
                onClick={() => shareFocusNews(selectedFocusNews)}
                className="h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center gap-2 text-[11px] font-black active:scale-[0.98]"
              >
                <Share2 className="w-4 h-4" />
                分享
              </button>
            </div>

            <div className="rounded-[1.5rem] bg-white border border-slate-100 p-4">
              <h4 className="text-[12px] font-black text-slate-900">为什么出现在主关注</h4>
              <p className="text-[11px] font-bold text-slate-500 leading-relaxed mt-2">
                这条新闻命中了 {mainFocus.name} 的车队、车手或系列标签，评论区也只围绕这条内容展开。
              </p>
            </div>
          </div>
        </div>

        <CommentThread
          contentId={`focus-news-${mainFocus.id}-${selectedFocusNews.id}`}
          title="主关注评论"
          initialComments={buildFocusNewsComments(mainFocus, selectedFocusNews)}
        />

        {focusToast && (
          <div className="fixed left-0 right-0 bottom-28 z-[90] px-4 pointer-events-none">
            <div className="max-w-md mx-auto rounded-2xl bg-slate-900 text-white px-4 py-3 text-[11px] font-black flex items-center gap-2 shadow-2xl">
              <Check className="w-4 h-4 text-green-400" />
              {focusToast}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (selectedSocialItem !== null && selectedSocialIndex !== null) {
    const itemKey = `${mainFocus.id}-${selectedSocialIndex}`;
    const liked = likedSocial.includes(itemKey);

    return (
      <div className="space-y-5 pb-10">
        <button
          onClick={() => setSelectedSocialIndex(null)}
          className="flex items-center gap-2 text-[11px] font-black text-slate-500 active:text-racing-red"
        >
          <ArrowLeft className="w-4 h-4" /> 返回主关注
        </button>

        <div className="glass-morphism rounded-[2rem] p-5 border border-white/80 shadow-premium space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedSocialItem.user}`} alt="" className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200" />
              <div className="min-w-0">
                <p className="text-[10px] font-black text-racing-red uppercase tracking-[0.25em]">主关注社区</p>
                <h3 className="text-[14px] font-black text-slate-900 truncate">{selectedSocialItem.user}</h3>
                <p className="text-[9px] font-bold text-slate-400 mt-1">{selectedSocialItem.time}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest">{selectedSocialItem.type}</span>
          </div>

          <p className="text-[14px] font-bold text-slate-700 leading-relaxed">{selectedSocialItem.text}</p>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => toggleSocialLike(itemKey)}
              className={`h-12 rounded-2xl border flex items-center justify-center gap-2 text-[11px] font-black active:scale-[0.98] ${liked ? 'bg-racing-red/5 border-racing-red/10 text-racing-red' : 'bg-white border-slate-100 text-slate-600'}`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-racing-red/20' : ''}`} />
              {liked ? '已点赞' : '点赞'}
            </button>
            <button
              onClick={() => showFocusToast('主关注动态分享链接已准备好')}
              className="h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center gap-2 text-[11px] font-black active:scale-[0.98]"
            >
              <Share2 className="w-4 h-4" />
              分享
            </button>
          </div>
        </div>

        <CommentThread
          contentId={`focus-social-${itemKey}`}
          title="动态评论"
          initialComments={[
            { user: `${getFocusSeed(mainFocus)}_Fan`, role: '主关注', text: `${mainFocus.name} 相关讨论集中到详情页后，点赞和评论都能沉淀下来。`, time: '8分钟前', likes: 18 },
            { user: 'RaceLoop', role: '社区', text: '只看自己关注对象的社区动态，比混在大论坛里清楚很多。', time: '19分钟前', likes: 9 },
          ]}
          onCommentAdded={() => markSocialComment(itemKey)}
        />

        {focusToast && (
          <div className="fixed left-0 right-0 bottom-28 z-[90] px-4 pointer-events-none">
            <div className="max-w-md mx-auto rounded-2xl bg-slate-900 text-white px-4 py-3 text-[11px] font-black flex items-center gap-2 shadow-2xl">
              <Check className="w-4 h-4 text-green-400" />
              {focusToast}
            </div>
          </div>
        )}
      </div>
    );
  }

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
                  <EntityMark entity={mainFocus} size="md" />
                  <div 
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center border border-white shadow-sm"
                    style={{ backgroundColor: mainFocus.color }}
                  >
                  </div>
                </div>
                <div className="min-w-0">
                   <h1 className="max-w-[210px] truncate text-lg font-black tracking-tight uppercase italic text-slate-900 leading-none">{mainFocus.name}</h1>
                   <div className="flex items-center gap-2 mt-1">
                     <span className="text-[8px] font-black text-white px-1 py-0.5 bg-slate-900 rounded uppercase tracking-[0.2em]">Syncing</span>
                   </div>
                </div>
              </div>
              
              <button 
                type="button"
                onClick={() => setIsSelecting(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-racing-red transition-all active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">切换</span>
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

            {focusToast && (
              <div className="mx-2 rounded-2xl bg-slate-900 text-white px-4 py-3 text-[11px] font-black flex items-center gap-2 shadow-xl">
                <Check className="w-4 h-4 text-green-400" />
                {focusToast}
              </div>
            )}

            <div className="space-y-4 px-2">
              <div className="flex items-center justify-between px-4">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400">专属新闻 Focus News</h3>
                <span className="text-[9px] font-black text-racing-red">只看 {mainFocus.name}</span>
              </div>
              <div className="space-y-3">
                {focusNews.map(news => (
                  <div
                    key={news.id}
                    onClick={() => setSelectedFocusNews(news)}
                    className="bg-white rounded-[1.75rem] border border-slate-100 p-4 shadow-premium cursor-pointer active:scale-[0.99] transition-all"
                  >
                    <div className="flex gap-3">
                      <div className="w-20 h-16 rounded-2xl overflow-hidden flex-none bg-slate-100">
                        <img src={news.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[8px] font-black text-racing-red uppercase tracking-widest">{news.category || '快讯'} · {news.time}</p>
                        <h4 className="text-[12px] font-black text-slate-900 leading-snug line-clamp-2 mt-1">{news.title}</h4>
                        <p className="text-[9px] font-bold text-slate-400 mt-1">{news.source}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          saveFocusNews(news);
                        }}
                        className={`flex-1 h-10 rounded-2xl border text-[10px] font-black flex items-center justify-center gap-2 ${isSavedItem(`news-${news.id}`) ? 'bg-racing-red/5 border-racing-red/10 text-racing-red' : 'bg-slate-50 border-slate-100 text-slate-500'}`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        {isSavedItem(`news-${news.id}`) ? '已收藏' : '收藏'}
                      </button>
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedFocusNews(news);
                        }}
                        className="flex-1 h-10 rounded-2xl bg-slate-900 text-white text-[10px] font-black flex items-center justify-center gap-2"
                      >
                        <Newspaper className="w-3.5 h-3.5" />
                        看详情
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 px-2">
              <div className="flex items-center justify-between px-4">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400">相关赛程 Race Link</h3>
                <button
                  onClick={() => {
                    setRaceTab('schedule');
                    setView('races');
                  }}
                  className="text-[10px] font-black text-racing-red"
                >
                  全部
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {focusRaces.map(race => (
                  <button
                    key={race.id}
                    onClick={() => openRoute({ view: 'races', kind: 'race', id: race.id, tab: race.status === 'LIVE' ? 'live' : 'schedule' })}
                    className="bg-white rounded-[1.5rem] border border-slate-100 p-4 text-left shadow-premium active:scale-[0.98]"
                  >
                    <Calendar className={`w-4 h-4 ${race.status === 'LIVE' ? 'text-racing-red' : 'text-racing-blue'}`} />
                    <h4 className="text-[12px] font-black text-slate-900 line-clamp-2 mt-4">{race.name}</h4>
                    <p className="text-[9px] font-bold text-slate-400 leading-relaxed mt-2">{race.circuit} · {race.date}</p>
                    <p className="text-[9px] font-black text-racing-red mt-3">{race.status === 'LIVE' ? 'LIVE NOW' : race.status}</p>
                  </button>
                ))}
              </div>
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
                {focusSocialItems.map((item, i) => {
                  const itemKey = `${mainFocus.id}-${i}`;
                  const liked = likedSocial.includes(itemKey);
                  const commented = commentedSocial.includes(itemKey);

                  return (
                  <div key={itemKey} className="p-4 bg-white rounded-[1.75rem] border border-slate-100 space-y-3 shadow-premium group active:scale-[0.99] transition-all">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shadow-inner">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.user}`} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="text-[11px] font-black text-slate-900 block leading-none">{item.user}</span>
                            <span className="text-[9px] text-slate-400 font-bold tracking-tight mt-1.5 block leading-none">{item.time}</span>
                          </div>
                       </div>
                       <span className={`text-[8px] px-2.5 py-1 rounded-lg font-black tracking-widest ${item.type === 'TEAM' ? 'bg-racing-red text-white' : 'bg-slate-100 text-slate-500 uppercase'}`}>{item.type}</span>
                    </div>
                    <p className="text-[12px] text-slate-600 leading-relaxed font-bold">{item.text}</p>
                    <div className="flex items-center gap-3 pt-3 border-t border-slate-50">
                        <button
                          onClick={() => toggleSocialLike(itemKey)}
                          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] font-black border ${liked ? 'bg-racing-red/5 border-racing-red/10 text-racing-red' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                        >
                          <Heart className={`w-4 h-4 ${liked ? 'fill-racing-red/20' : ''}`} />
                          {liked ? '1.2k+1' : '1.2k'}
                        </button>
                        <button
                          onClick={() => {
                            markSocialComment(itemKey);
                            setSelectedSocialIndex(i);
                          }}
                          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] font-black border ${commented ? 'bg-racing-blue/5 border-racing-blue/10 text-racing-blue' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                        >
                          <MessageSquare className="w-4 h-4" />
                          {commented ? '已参与' : '84'}
                        </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* 情报流 */}
            <div className="space-y-4 px-2 pb-16">
              <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-400 px-4">情报速达 Internal Intel</h3>
              <div className="space-y-4">
                {getFocusIntelItems(mainFocus).map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-white rounded-[1.75rem] border border-slate-100 group hover:border-slate-300 transition-all shadow-premium">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-none shadow-lg ${item.color} text-white`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[12px] text-slate-700 leading-relaxed font-bold">{item.text}</p>
                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <span className="text-[9px] text-slate-400 font-bold block tracking-widest uppercase">{item.time}</span>
                        <button onClick={() => showFocusToast('已加入主关注时间线')} className="text-[9px] font-black text-racing-red">追踪</button>
                      </div>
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
            className="fixed inset-0 z-[80] bg-slate-50 flex flex-col pt-4 overflow-hidden"
          >
            <div className="px-4 flex items-center justify-between mb-5">
               <div>
                  <p className="text-[9px] font-black text-racing-red uppercase tracking-[0.22em]">Follow Focus</p>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase italic mt-1">选择主关注</h3>
                  <p className="text-[11px] font-bold text-slate-400 mt-1">车队或车手，只同步相关内容</p>
               </div>
               <button type="button" aria-label="关闭主关注选择" onClick={() => setIsSelecting(false)} className="w-10 h-10 bg-white rounded-2xl border border-slate-200 shadow-premium flex items-center justify-center active:scale-90 transition-all">
                  <X className="w-5 h-5 text-slate-500" />
               </button>
            </div>

            {/* 步骤 1: 赛事系列选择 */}
            <div className="px-4 mb-4">
               <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-lg bg-slate-900 text-white flex items-center justify-center text-[9px] font-black shadow-lg">01</div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.16em]">选择赛事分类</p>
               </div>
               <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 -mx-1 px-1">
                  {MOCK_RACE_SERIES.map(series => (
                    <button 
                      type="button"
                      key={series.id}
                      onClick={() => setSelectedSeries(series.id)}
                      className={`group flex items-center gap-2 min-w-[108px] px-3 py-3 rounded-2xl border transition-all duration-300 ${selectedSeries === series.id ? 'bg-white border-slate-900 shadow-xl' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}
                    >
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black italic text-[10px] transition-colors ${selectedSeries === series.id ? 'bg-slate-900 text-white' : 'bg-slate-50'}`}>
                        {series.logo}
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-tight truncate ${selectedSeries === series.id ? 'text-slate-900' : 'text-slate-400'}`}>{series.name}</span>
                    </button>
                  ))}
               </div>
            </div>

            {/* 步骤 2: 目标选择 */}
            <div className="px-4 mb-0 border-t border-slate-100 pt-5 flex-1 flex flex-col bg-white rounded-t-[2rem] shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.05)]">
               <div className="flex items-center justify-between mb-4 gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-lg bg-racing-red text-white flex items-center justify-center text-[9px] font-black shadow-lg flex-none">02</div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.16em] truncate">追踪目标</p>
                  </div>
                  <div className="bg-slate-100 p-1 rounded-2xl flex gap-1">
                    {[
                      { id: 'TEAM', label: '车队' },
                      { id: 'DRIVER', label: '车手' }
                    ].map(type => (
                      <button 
                        type="button"
                        key={type.id}
                        onClick={() => setFilterType(type.id as any)}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === type.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto no-scrollbar pb-24 space-y-3">
                  {filteredEntities.length > 0 ? filteredEntities.map(entity => (
                    <button 
                      type="button"
                      key={entity.id}
                      onClick={() => handleSelect(entity)}
                      className={`w-full flex items-center gap-3 p-3 rounded-[1.5rem] border transition-all active:scale-[0.97] group ${mainFocus.id === entity.id ? 'bg-white border-racing-red shadow-xl ring-1 ring-racing-red/20' : 'bg-white border-slate-100 hover:border-slate-300'}`}
                    >
                       <div className="group-hover:scale-105 transition-transform">
                          <EntityMark entity={entity} size="md" />
                       </div>
                       <div className="flex-1 text-left min-w-0">
                          <h4 className="text-[14px] font-black text-slate-900 tracking-tight italic uppercase truncate">{entity.name}</h4>
                          <div className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entity.color }} />
                             {entity.type} · {entity.recentRank || entity.nationality || entity.headquarters}
                          </div>
                       </div>
                       <div className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all flex-none ${mainFocus.id === entity.id ? 'bg-racing-red text-white shadow-lg shadow-racing-red/40' : 'bg-slate-50 text-slate-300 group-hover:bg-slate-100'}`}>
                          {mainFocus.id === entity.id ? <Check className="w-5 h-5" /> : <ArrowRight className="w-4 h-4" />}
                       </div>
                    </button>
                  )) : (
                    <div className="py-14 text-center bg-white rounded-[2rem] border border-dashed border-slate-200">
                       <Search className="w-9 h-9 text-slate-200 mx-auto mb-3" />
                       <p className="text-[12px] font-bold text-slate-400">目前暂无该分类的同步目标</p>
                    </div>
                  )}
               </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 px-4 py-4 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex items-center justify-between z-10">
                <span className="text-[10px] font-bold text-slate-400">同步专属竞速情报库</span>
                <div className="flex items-center gap-2 px-3 py-2 bg-slate-900 rounded-full">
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
