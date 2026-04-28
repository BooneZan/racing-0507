import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronRight,
  CircleDollarSign,
  FileText,
  Flag,
  Gamepad2,
  Gauge,
  LayoutGrid,
  Monitor,
  Search,
  Settings2,
  Shield,
  Star,
  Trophy,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';

type SimPage = 'hub' | 'equipment' | 'games' | 'activities' | 'profile';
type EquipmentCategory = 'base' | 'pedals' | 'shifter' | 'handbrake' | 'cockpit' | 'display';
type GameTab = 'newbie' | 'settings' | 'mods' | 'online' | 'support';

const SIM_ENTRY_CARDS = [
  {
    id: 'equipment',
    title: '设备',
    subtitle: '查品牌、看分类、比参数、看兼容',
    badge: 'Equipment',
    icon: Shield,
    tone: 'text-blue-500'
  },
  {
    id: 'games',
    title: '游戏',
    subtitle: '看每个游戏是做什么的，再进专属页',
    badge: 'Games',
    icon: Gamepad2,
    tone: 'text-green-500'
  },
  {
    id: 'activities',
    title: '活动',
    subtitle: '社区比赛、联赛招募、练习赛、挑战赛',
    badge: 'Events',
    icon: Flag,
    tone: 'text-racing-red'
  },
  {
    id: 'profile',
    title: '我的',
    subtitle: '个人车库、常玩游戏、最好成绩、收藏',
    badge: 'Profile',
    icon: Users,
    tone: 'text-amber-500'
  }
] as const;

const EQUIPMENT_CATEGORIES = [
  { id: 'base', label: '方向盘基座' },
  { id: 'pedals', label: '踏板' },
  { id: 'shifter', label: '排挡' },
  { id: 'handbrake', label: '手刹' },
  { id: 'cockpit', label: '座舱' },
  { id: 'display', label: '显示器 / VR' }
] as const;

const EQUIPMENT_BRANDS = ['全部', 'Moza', 'Simagic', 'Fanatec', 'Logitech', 'Asetek'] as const;
const EQUIPMENT_PLATFORMS = ['全部', 'PC', 'Xbox', 'PlayStation'] as const;

const EQUIPMENT_LIBRARY = [
  {
    id: 'eq-r12',
    brand: 'Moza',
    name: 'R12 直驱基座',
    category: 'base',
    platform: 'PC',
    price: '¥3999',
    fit: '进阶 PC 玩家',
    specs: { 扭矩: '12Nm', 架构: '直驱', 材质: '航空级铝合金', 兼容: 'PC' }
  },
  {
    id: 'eq-alpha-mini',
    brand: 'Simagic',
    name: 'Alpha Mini',
    category: 'base',
    platform: 'PC',
    price: '¥4280',
    fit: '联赛和耐力赛玩家',
    specs: { 扭矩: '10Nm', 架构: '直驱', 生态: '完整', 兼容: 'PC' }
  },
  {
    id: 'eq-p1000',
    brand: 'Simagic',
    name: 'P1000 踏板',
    category: 'pedals',
    platform: 'PC',
    price: '¥2899',
    fit: '想先提升刹车控制',
    specs: { 传感: '称重', 结构: '液压可选', 兼容: 'PC', 人群: 'GT / 耐力赛' }
  },
  {
    id: 'eq-csl-v2',
    brand: 'Fanatec',
    name: 'CSL Elite V2',
    category: 'pedals',
    platform: 'Xbox',
    price: '¥2199',
    fit: '主机和 PC 双平台',
    specs: { 传感: '称重', 结构: '金属骨架', 兼容: 'PC / Xbox', 人群: '入门到进阶' }
  },
  {
    id: 'eq-hgp',
    brand: 'Moza',
    name: 'HGP 排挡',
    category: 'shifter',
    platform: 'PC',
    price: '¥999',
    fit: '街车和拉力玩家',
    specs: { 类型: 'H 挡', 手感: '机械阻尼', 兼容: 'PC', 人群: '拉力 / 街车' }
  },
  {
    id: 'eq-hbp',
    brand: 'Moza',
    name: 'HBP 手刹',
    category: 'handbrake',
    platform: 'PC',
    price: '¥699',
    fit: '漂移和 WRC 玩家',
    specs: { 传感: '霍尔', 结构: '金属', 兼容: 'PC', 人群: '拉力 / 漂移' }
  },
  {
    id: 'eq-art',
    brand: 'GT Omega',
    name: 'ART 座舱',
    category: 'cockpit',
    platform: 'PC',
    price: '¥1699',
    fit: '空间有限的新手',
    specs: { 类型: '入门 rig', 扩展: '可加支架', 占地: '中等', 人群: '桌面升级党' }
  },
  {
    id: 'eq-quest3',
    brand: 'Meta',
    name: 'Quest 3',
    category: 'display',
    platform: 'PC',
    price: '¥3499',
    fit: '沉浸优先玩家',
    specs: { 类型: 'VR', 视野: '沉浸感强', 占地: '低', 人群: '单人练习 / 热圈' }
  }
] as const;

const COMPATIBILITY_ROWS = [
  { hardware: 'Fanatec CSL DD', platform: 'Xbox', game: 'ACC', status: '可用', note: '需要对应认证盘体' },
  { hardware: 'Moza R5', platform: 'PlayStation', game: 'GT7', status: '受限', note: '需要转接方案，稳定性一般' },
  { hardware: 'Quest 3', platform: 'PC', game: 'iRacing', status: '推荐', note: '社区调校成熟，体验稳定' }
];

const RIG_SHOWCASE = [
  { user: 'RigLab_老高', title: '双用途 GT / Rally 座舱', gear: 'Simagic Alpha + P1000 + Quest 3', likes: '2.4k' },
  { user: 'MonzaLateBraker', title: '桌面党升级第一套直驱', gear: 'Moza R9 + 称重踏板 + 34 寸带鱼屏', likes: '1.1k' }
];

const SETTINGS_SHARES = [
  { title: 'ACC GT3 入门 FFB', detail: '适合 5-9Nm 直驱，强调路感和容错' },
  { title: 'EA WRC 手刹曲线模板', detail: '适合霍尔手刹和序列挡玩家' }
];

const PREBUY_TAGS = ['预算 3000-5000', '桌面空间小', '夜间噪音敏感', '主机兼容优先', '只玩 GT3', '拉力为主'];

const GAMES = [
  {
    id: 'iracing',
    name: 'iRacing',
    summary: '官方赛季、Rating、耐力赛和结构化多人体验',
    intro: '适合想认真跑排位、联赛和耐力赛的玩家，内容沉淀和多人生态都很成熟。',
    highlights: ['Rookie Mazda', 'GT3 固定赛', 'IMSA', '耐力赛'],
    servers: ['Rookie Mazda 晚间房', 'GT3 固定赛高峰时段', 'IMSA 周末耐力练习'],
    tabs: {
      newbie: ['先跑 MX-5 和 GR86，优先把赛道熟悉度提上来。', '新手不要急着卷 iRating，先把 incident 控下来。'],
      settings: ['FFB 建议先避免削波，再按车型微调细节。', '超宽屏和三屏建议按真实坐姿重标视角。'],
      mods: ['iRacing 不走传统 MOD 路线，更适合整理工具、涂装和 HUD 资源。'],
      online: ['重点看 Rookie、GT3、IMSA 和耐力赛时段。'],
      support: ['高频问题集中在掉帧、语音、踏板死区和黑旗规则。']
    }
  },
  {
    id: 'acc',
    name: 'ACC',
    summary: 'GT3 / GT4 体验成熟，调校和长距离讨论氛围强',
    intro: '适合 GT3 玩家做 setup、跑联机和复盘热圈，也是最适合做结构化内容沉淀的游戏之一。',
    highlights: ['GT3 Setup', 'LFM', '耐力赛', '热圈复盘'],
    servers: ['LFM 排位入口', '社区 GT3 夜赛', 'Monza 新手练习房'],
    tabs: {
      newbie: ['先从 Monza、Spa、Barcelona 这种高频赛道入门。', '新手先练胎温和刹车释放，不要先卷 setup。'],
      settings: ['转向锁、踏板曲线和 TC/ABS 档位是最常见入门问题。', '推荐把 setup 分享做成结构化字段上传。'],
      mods: ['ACC MOD 不算主线，但 HUD、涂装和工具类需求很稳定。'],
      online: ['适合沉淀 LFM 入口、常用联机房和每周热门排位时段。'],
      support: ['掉线、无法进房、方向盘识别和更新兼容是高频反馈。']
    }
  },
  {
    id: 'lmu',
    name: 'Le Mans Ultimate',
    summary: 'WEC 与耐力赛规则天然适合做战术和复盘沉淀',
    intro: '适合喜欢 Hypercar、长距离和策略讨论的玩家，特别适合发展小队和车队内容。',
    highlights: ['Hypercar', '车队战术', '夜赛', '双人耐力'],
    servers: ['社区周赛', 'Hypercar 练习夜场', '双人耐力测试房'],
    tabs: {
      newbie: ['重点做耐力赛流程、蓝旗礼让和 traffic 管理入门。'],
      settings: ['建议单独整理混动能量、轮胎和夜赛可视化参数。'],
      mods: ['工具链还在生长期，更适合做资源导航而非深 MOD 社区。'],
      online: ['主推周赛、车队招募和夜赛时段推荐。'],
      support: ['热点在性能优化、网络同步和赛事稳定性。']
    }
  },
  {
    id: 'wrc',
    name: 'EA WRC',
    summary: '拉力玩家关注手刹、路书、路感和连续练习',
    intro: '适合想做拉力玩家社区的人群，活动、俱乐部和手刹调校都是天然内容点。',
    highlights: ['拉力手刹', '赛段挑战', '俱乐部赛', '路书节奏'],
    servers: ['周末俱乐部挑战', '芬兰赛段刷圈组', 'WRC 新手夜聊群'],
    tabs: {
      newbie: ['新手先解决节奏和视线，不要先追极限推。'],
      settings: ['推荐独立维护手刹、序列挡、方向盘锁角模板。'],
      mods: ['可沉淀 liveries、音效和视觉包整合帖。'],
      online: ['俱乐部招募和阶段赛约跑最适合做增长入口。'],
      support: ['高频问题集中在外设识别、手刹曲线和稳定性。']
    }
  }
] as const;

const ACTIVITY_BOARDS = [
  { title: '社区 GT3 夜赛', subtitle: 'ACC · Monza · 20:30 发车', meta: '报名中 48 人' },
  { title: '新手练习营', subtitle: 'iRacing · Rookie Mazda 训练', meta: '每周二固定开房' },
  { title: '周末耐力搭档招募', subtitle: 'LMU · 双人耐力小队', meta: '缺主力车手 / 工程师' },
  { title: 'WRC 俱乐部挑战', subtitle: 'EA WRC · Finland 赛段', meta: '已开赛 3 天' }
];

const LEAGUE_RECRUITMENTS = [
  { team: 'Night Stint Racing', game: 'LMU', need: '耐力赛主力车手 / 战略手', note: '周三晚集训，周末正赛' },
  { team: 'Apex Friends', game: 'ACC', need: 'GT3 新人和数据党', note: '欢迎新手，重视复盘' }
];

const PROFILE_SUMMARY = {
  name: 'Aiboo Racing',
  rank: '模拟车手 Lv.18',
  team: 'Intake Garage',
  best: 'Monza GT3 1:47.8',
  games: ['ACC', 'iRacing', 'EA WRC'],
  rig: ['Moza R12', 'Simagic P1000', '34 寸单屏', 'GT Omega ART']
};

export default function GearView() {
  const [page, setPage] = useState<SimPage>('hub');
  const [equipmentCategory, setEquipmentCategory] = useState<EquipmentCategory>('base');
  const [equipmentBrand, setEquipmentBrand] = useState<string>('全部');
  const [equipmentPlatform, setEquipmentPlatform] = useState<string>('全部');
  const [equipmentQuery, setEquipmentQuery] = useState('');
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(null);
  const [selectedGame, setSelectedGame] = useState<(typeof GAMES)[number] | null>(null);
  const [gameTab, setGameTab] = useState<GameTab>('newbie');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, selectedGame, gameTab]);

  const filteredEquipment = EQUIPMENT_LIBRARY.filter((item) => {
    const categoryMatch = item.category === equipmentCategory;
    const brandMatch = equipmentBrand === '全部' || item.brand === equipmentBrand;
    const platformMatch = equipmentPlatform === '全部' || item.platform === equipmentPlatform;
    const query = equipmentQuery.trim().toLowerCase();
    const textMatch = !query || item.name.toLowerCase().includes(query) || item.brand.toLowerCase().includes(query) || item.fit.toLowerCase().includes(query);

    return categoryMatch && brandMatch && platformMatch && textMatch;
  });

  const selectedEquipment = EQUIPMENT_LIBRARY.find((item) => item.id === selectedEquipmentId) || filteredEquipment[0] || EQUIPMENT_LIBRARY[0];

  const renderBackHeader = (title: string, description: string, onBack: () => void) => (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-11 h-11 rounded-2xl bg-white border border-slate-100 shadow-premium flex items-center justify-center active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-slate-500" />
        </button>
        <div>
          <p className="text-[10px] font-black text-racing-blue uppercase tracking-[0.25em]">Simulation</p>
          <h2 className="text-2xl font-display font-black italic text-slate-900 mt-1">{title}</h2>
        </div>
      </div>

      <div className="glass-morphism rounded-[2rem] p-5 border border-white/80">
        <p className="text-[12px] font-bold text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );

  const renderHub = () => (
    <div className="space-y-6">
      <div className="glass-morphism rounded-[2.25rem] p-6 border border-white/80 overflow-hidden relative">
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-racing-red/5 blur-2xl" />
        <p className="text-[10px] font-black text-racing-blue uppercase tracking-[0.25em] relative z-10">Simulation</p>
        <h2 className="text-3xl font-display font-black italic text-slate-900 mt-3 relative z-10">模拟</h2>
        <p className="text-[12px] font-bold text-slate-500 leading-relaxed mt-3 max-w-[250px] relative z-10">
          从模拟玩家最在意的三件事切入：设备怎么买、设置怎么调、成绩怎么提高。
        </p>
        <div className="flex flex-wrap gap-2 mt-5 relative z-10">
          {['设备怎么买', '设置怎么调', '活动怎么找'].map((tag) => (
            <span key={tag} className="px-3 py-2 rounded-full bg-slate-100 text-[10px] font-black text-slate-500 border border-slate-200">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {SIM_ENTRY_CARDS.map((card) => (
          <button
            key={card.id}
            onClick={() => {
              setPage(card.id as SimPage);
              if (card.id !== 'games') {
                setSelectedGame(null);
              }
            }}
            className="glass-morphism rounded-[1.75rem] p-5 border border-white/80 shadow-premium text-left active:scale-[0.98] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black text-racing-blue uppercase tracking-widest">{card.badge}</span>
              <card.icon className={`w-5 h-5 ${card.tone}`} />
            </div>
            <h3 className="text-[18px] font-display font-black italic text-slate-900 mt-6">{card.title}</h3>
            <p className="text-[10px] font-bold text-slate-500 leading-relaxed mt-2">{card.subtitle}</p>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">热门活动 Hot Events</h3>
          <button onClick={() => setPage('activities')} className="text-[10px] font-bold text-racing-blue">查看全部</button>
        </div>
        <div className="space-y-3">
          {ACTIVITY_BOARDS.slice(0, 2).map((item) => (
            <button
              key={item.title}
              onClick={() => setPage('activities')}
              className="w-full glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium text-left active:scale-[0.99] transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-black text-slate-900">{item.title}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{item.subtitle}</p>
                </div>
                <Calendar className="w-4 h-4 text-slate-300" />
              </div>
              <p className="text-[10px] text-slate-500 font-bold mt-3">{item.meta}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">设备精选 Equipment Picks</h3>
          <button onClick={() => setPage('equipment')} className="text-[10px] font-bold text-racing-blue">去看设备</button>
        </div>
        <div className="space-y-3">
          {EQUIPMENT_LIBRARY.slice(0, 2).map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setPage('equipment');
                setEquipmentCategory(item.category);
                setEquipmentBrand(item.brand);
                setSelectedEquipmentId(item.id);
              }}
              className="w-full glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium text-left active:scale-[0.99] transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{item.brand}</p>
                  <h4 className="text-[14px] font-display font-black italic text-slate-900 mt-2">{item.name}</h4>
                </div>
                <span className="text-[12px] font-black text-racing-red mono-data">{item.price}</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold mt-3">{item.fit}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEquipment = () => (
    <div className="space-y-6">
      {renderBackHeader('设备', '像汽车之家那样先按品牌和分类筛，再看参数、适合人群、兼容平台和设置分享。', () => setPage('hub'))}

      <div className="glass-morphism rounded-[1.75rem] p-4 border border-white/80 shadow-premium flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-300" />
        <input
          value={equipmentQuery}
          onChange={(event) => setEquipmentQuery(event.target.value)}
          placeholder="搜索品牌、型号、适合人群"
          className="w-full bg-transparent text-[12px] font-bold text-slate-700 outline-none placeholder:text-slate-300"
        />
      </div>

      <div className="space-y-2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] px-1">品牌</p>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1">
          {EQUIPMENT_BRANDS.map((brand) => (
            <button
              key={brand}
              onClick={() => setEquipmentBrand(brand)}
              className={`px-4 py-3 rounded-full border text-[10px] font-black whitespace-nowrap transition-all ${equipmentBrand === brand ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] px-1">分类</p>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1">
          {EQUIPMENT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setEquipmentCategory(category.id)}
              className={`px-4 py-3 rounded-full border text-[10px] font-black whitespace-nowrap transition-all ${equipmentCategory === category.id ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] px-1">平台</p>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1">
          {EQUIPMENT_PLATFORMS.map((platform) => (
            <button
              key={platform}
              onClick={() => setEquipmentPlatform(platform)}
              className={`px-4 py-3 rounded-full border text-[10px] font-black whitespace-nowrap transition-all ${equipmentPlatform === platform ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredEquipment.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedEquipmentId(item.id)}
            className={`w-full glass-morphism rounded-[1.5rem] p-4 border shadow-premium text-left active:scale-[0.99] transition-all ${selectedEquipment.id === item.id ? 'border-racing-blue/30' : 'border-white/80'}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{item.brand}</p>
                <h4 className="text-[14px] font-display font-black italic text-slate-900 mt-2">{item.name}</h4>
                <p className="text-[10px] text-slate-500 font-bold mt-2">{item.fit}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-black text-racing-red mono-data">{item.price}</p>
                <p className="text-[9px] text-slate-400 font-bold mt-2">{item.platform}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {Object.entries(item.specs).slice(0, 3).map(([key, value]) => (
                <span key={key} className="px-2.5 py-1 rounded-full bg-slate-100 text-[9px] font-bold text-slate-500 border border-slate-200">
                  {key}: {value}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {selectedEquipment && (
        <div className="glass-morphism rounded-[2rem] p-5 border border-white/80 shadow-premium">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{selectedEquipment.brand}</p>
              <h4 className="text-[18px] font-display font-black italic text-slate-900 mt-2">{selectedEquipment.name}</h4>
            </div>
            <span className="text-[14px] font-black text-racing-red mono-data">{selectedEquipment.price}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-5">
            {Object.entries(selectedEquipment.specs).map(([key, value]) => (
              <div key={key} className="rounded-[1.25rem] bg-slate-50 border border-slate-100 p-3">
                <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest">{key}</p>
                <p className="text-[11px] font-bold text-slate-700 mt-2">{value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">兼容性数据库 Compatibility</h3>
        <div className="space-y-3">
          {COMPATIBILITY_ROWS.map((row) => (
            <div key={`${row.hardware}-${row.game}`} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-black text-slate-900">{row.hardware}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{row.platform} · {row.game}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-black ${row.status === '推荐' ? 'bg-green-50 text-green-600' : row.status === '可用' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>{row.status}</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold mt-3">{row.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">设置分享 Setup Shares</h3>
        <div className="space-y-3">
          {SETTINGS_SHARES.map((item) => (
            <div key={item.title} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <p className="text-[12px] font-black text-slate-900">{item.title}</p>
              <p className="text-[10px] text-slate-500 font-bold mt-2">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">Rig 装机秀</h3>
        <div className="space-y-3">
          {RIG_SHOWCASE.map((rig) => (
            <div key={rig.title} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{rig.user}</p>
              <h4 className="text-[14px] font-display font-black italic text-slate-900 mt-2">{rig.title}</h4>
              <p className="text-[10px] text-slate-500 font-bold mt-2">{rig.gear}</p>
              <p className="text-[9px] text-slate-400 font-bold mt-3">{rig.likes} 喜欢</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">买前咨询</h3>
        <div className="flex flex-wrap gap-3">
          {PREBUY_TAGS.map((tag) => (
            <button key={tag} className="px-4 py-3 rounded-full bg-white border border-slate-100 shadow-sm text-[10px] font-black text-slate-500">
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGames = () => {
    if (!selectedGame) {
      return (
        <div className="space-y-6">
          {renderBackHeader('游戏', '先看各个模拟游戏分别适合什么玩家，再进入对应游戏详情看设置、联机和问题反馈。', () => setPage('hub'))}

          <div className="space-y-3">
            {GAMES.map((game) => (
              <button
                key={game.id}
                onClick={() => {
                  setSelectedGame(game);
                  setGameTab('newbie');
                }}
                className="w-full glass-morphism rounded-[1.5rem] p-5 border border-white/80 shadow-premium text-left active:scale-[0.99] transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[16px] font-display font-black italic text-slate-900">{game.name}</h4>
                    <p className="text-[10px] text-slate-500 font-bold mt-2 leading-relaxed">{game.summary}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300" />
                </div>
                <p className="text-[10px] text-slate-500 font-bold mt-4">{game.intro}</p>
              </button>
            ))}
          </div>
        </div>
      );
    }

    const tabConfig = [
      { id: 'newbie', label: '新手', icon: BookOpen },
      { id: 'settings', label: '设置', icon: Settings2 },
      { id: 'mods', label: 'MOD', icon: Wrench },
      { id: 'online', label: '联机', icon: Users },
      { id: 'support', label: '问题反馈', icon: FileText }
    ] as const;

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSelectedGame(null)}
            className="w-11 h-11 rounded-2xl bg-white border border-slate-100 shadow-premium flex items-center justify-center active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-slate-500" />
          </button>
          <div>
            <p className="text-[10px] font-black text-racing-blue uppercase tracking-[0.25em]">Game Community</p>
            <h2 className="text-2xl font-display font-black italic text-slate-900 mt-1">{selectedGame.name}</h2>
          </div>
        </div>

        <div className="glass-morphism rounded-[2rem] p-5 border border-white/80">
          <p className="text-[12px] font-bold text-slate-500 leading-relaxed">{selectedGame.intro}</p>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1">
          {tabConfig.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setGameTab(tab.id)}
              className={`px-4 py-3 rounded-full border flex items-center gap-2 text-[10px] font-black whitespace-nowrap transition-all ${gameTab === tab.id ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {selectedGame.tabs[gameTab].map((item) => (
            <div key={item} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <p className="text-[12px] font-bold text-slate-700 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">热门方向</h3>
          <div className="flex flex-wrap gap-3">
            {selectedGame.highlights.map((item) => (
              <span key={item} className="px-4 py-3 rounded-full bg-white border border-slate-100 shadow-sm text-[10px] font-black text-slate-500">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">推荐联机</h3>
          <div className="space-y-3">
            {selectedGame.servers.map((item) => (
              <div key={item} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-black text-slate-900">{item}</p>
                  <p className="text-[10px] text-slate-500 font-bold mt-2">适合继续沉淀服务器信息、活动时间和入门建议。</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 flex-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderActivities = () => (
    <div className="space-y-6">
      {renderBackHeader('活动', '把热门活动、社区比赛、练习赛和车队招募放在一起，不再把热门圈速放在这里。', () => setPage('hub'))}

      <div className="grid grid-cols-2 gap-4">
        {ACTIVITY_BOARDS.map((item) => (
          <div key={item.title} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
            <Calendar className="w-5 h-5 text-racing-red" />
            <h4 className="text-[13px] font-black text-slate-900 mt-4">{item.title}</h4>
            <p className="text-[10px] text-slate-500 font-bold mt-2 leading-relaxed">{item.subtitle}</p>
            <p className="text-[10px] font-black text-racing-blue mt-4">{item.meta}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">车队招募</h3>
        <div className="space-y-3">
          {LEAGUE_RECRUITMENTS.map((team) => (
            <div key={team.team} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-black text-slate-900">{team.team}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{team.game} · {team.need}</p>
                </div>
                <Users className="w-4 h-4 text-slate-300" />
              </div>
              <p className="text-[10px] text-slate-500 font-bold mt-3">{team.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-morphism rounded-[2rem] p-5 border border-white/80 shadow-premium">
        <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">社区比赛</p>
        <h4 className="text-[16px] font-display font-black italic text-slate-900 mt-3">固定时间、固定组合、固定讨论帖，比单纯圈速榜更容易带回流。</h4>
        <p className="text-[10px] text-slate-500 font-bold leading-relaxed mt-3">
          这里后面最适合继续加报名状态、比赛成绩卡和赛后自动战报。
        </p>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      {renderBackHeader('我的', '把个人设备、常玩游戏、最好成绩和所属车队做成一个车库页，而不是普通资料页。', () => setPage('hub'))}

      <div className="glass-morphism rounded-[2rem] p-5 border border-white/80 shadow-premium">
        <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{PROFILE_SUMMARY.rank}</p>
        <h3 className="text-2xl font-display font-black italic text-slate-900 mt-2">{PROFILE_SUMMARY.name}</h3>
        <p className="text-[10px] text-slate-500 font-bold mt-3">所属车队：{PROFILE_SUMMARY.team}</p>
        <p className="text-[10px] text-slate-500 font-bold mt-1">最好成绩：{PROFILE_SUMMARY.best}</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">个人车库</h3>
        <div className="space-y-3">
          {PROFILE_SUMMARY.rig.map((item) => (
            <div key={item} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Wrench className="w-4 h-4 text-racing-blue" />
                <span className="text-[12px] font-black text-slate-900">{item}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
          <Monitor className="w-5 h-5 text-racing-red" />
          <h4 className="text-[13px] font-black text-slate-900 mt-4">常玩游戏</h4>
          <p className="text-[10px] text-slate-500 font-bold leading-relaxed mt-2">{PROFILE_SUMMARY.games.join(' · ')}</p>
        </div>
        <div className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
          <Gauge className="w-5 h-5 text-racing-blue" />
          <h4 className="text-[13px] font-black text-slate-900 mt-4">收藏内容</h4>
          <p className="text-[10px] text-slate-500 font-bold leading-relaxed mt-2">设备参数页、活动页和设置模板统一收藏</p>
        </div>
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    if (page === 'hub') return renderHub();
    if (page === 'equipment') return renderEquipment();
    if (page === 'games') return renderGames();
    if (page === 'activities') return renderActivities();
    return renderProfile();
  };

  return (
    <div className="space-y-6 pb-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${page}-${selectedGame?.id || 'root'}-${gameTab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="space-y-6"
        >
          {renderCurrentPage()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
