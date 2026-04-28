import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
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
  ShoppingBag,
  Star,
  Trophy,
  Users,
  Wrench,
  Zap
} from 'lucide-react';

type SimSection = 'home' | 'equipment' | 'games' | 'laps' | 'events' | 'profile';
type EquipmentCategory = 'base' | 'pedals' | 'shifter' | 'handbrake' | 'cockpit' | 'display';
type GameTab = 'newbie' | 'settings' | 'mods' | 'online' | 'support';

const SIM_HEROES = [
  {
    title: '模拟玩家都在聊什么',
    subtitle: '设备怎么买、设置怎么调、成绩怎么提高',
    tag: 'Sim Hub',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=900'
  },
  {
    title: '每日热圈挑战上线',
    subtitle: '固定赛道与车型，天然带讨论和回流',
    tag: 'Daily Challenge',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=900'
  },
  {
    title: '先把 rig 配明白',
    subtitle: '从预算、空间、噪音和平台开始选',
    tag: 'Buying Guide',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=900'
  }
];

const SIM_SECTIONS = [
  { id: 'home', label: '首页', icon: LayoutGrid },
  { id: 'equipment', label: '设备', icon: Shield },
  { id: 'games', label: '游戏', icon: Gamepad2 },
  { id: 'laps', label: '圈速', icon: Trophy },
  { id: 'events', label: '赛事', icon: Flag },
  { id: 'profile', label: '我的', icon: Users }
] as const;

const EQUIPMENT_CATEGORIES = [
  { id: 'base', label: '方向盘基座', hint: '5-25Nm 扭矩段' },
  { id: 'pedals', label: '踏板', hint: '霍尔 / 称重 / 液压' },
  { id: 'shifter', label: '排挡', hint: 'H 挡 / 序列挡' },
  { id: 'handbrake', label: '手刹', hint: '拉力与漂移' },
  { id: 'cockpit', label: '座舱', hint: '折叠 / 型材 / 一体式' },
  { id: 'display', label: '显示器 / VR', hint: '单屏 / 三屏 / VR' }
] as const;

const EQUIPMENT_LIBRARY = {
  base: [
    { name: 'Moza R12', price: '¥3999', fit: '进阶 PC 玩家', specs: ['12Nm', '直驱', '铝合金机身'] },
    { name: 'Simagic Alpha Mini', price: '¥4280', fit: '联赛和耐力赛玩家', specs: ['10Nm', '生态完整', '细腻路感'] }
  ],
  pedals: [
    { name: 'Simagic P1000', price: '¥2899', fit: '想先提刹车控制', specs: ['称重', '液压可选', 'PC'] },
    { name: 'Fanatec CSL Elite V2', price: '¥2199', fit: '主机和 PC 双平台', specs: ['称重', '高性价比', '脚感稳定'] }
  ],
  shifter: [
    { name: 'Moza HGP', price: '¥999', fit: '街车和拉力玩家', specs: ['H 挡', '金属结构', '换挡阻尼强'] }
  ],
  handbrake: [
    { name: 'Moza HBP', price: '¥699', fit: '漂移和 WRC 玩家', specs: ['霍尔传感', '铝合金', '行程直接'] }
  ],
  cockpit: [
    { name: 'GT Omega ART', price: '¥1699', fit: '空间有限的新手', specs: ['入门 rig', '扩展性足', '安装简单'] },
    { name: '8020 型材座舱', price: '¥3299', fit: '高扭矩基座玩家', specs: ['抗扭强', '配件多', '后期可升级'] }
  ],
  display: [
    { name: 'Quest 3', price: '¥3499', fit: '沉浸优先玩家', specs: ['VR', '佩戴轻', '空间要求低'] },
    { name: '27 寸三屏方案', price: '¥6800', fit: '圈速和联赛党', specs: ['三屏', '视野稳定', '布置占地大'] }
  ]
} as const;

const RIG_SHOWCASE = [
  { user: 'RigLab_老高', title: '双用途 GT / Rally 座舱', gear: 'Simagic Alpha + P1000 + Quest 3', likes: '2.4k' },
  { user: 'MonzaLateBraker', title: '桌面党升级第一套直驱', gear: 'Moza R9 + 称重踏板 + 34 寸带鱼屏', likes: '1.1k' }
];

const COMPATIBILITY_ROWS = [
  { hardware: 'Fanatec CSL DD', platform: 'Xbox', game: 'ACC', status: '可用', note: '方向盘需要对应认证盘体' },
  { hardware: 'Moza R5', platform: 'PlayStation', game: 'GT7', status: '受限', note: '需要转接方案，稳定性一般' },
  { hardware: 'Quest 3', platform: 'PC', game: 'iRacing', status: '推荐', note: '社区调校成熟' }
];

const PREBUY_TAGS = ['预算 3000-5000', '桌面空间小', '夜间噪音敏感', '主机兼容优先', '只玩 GT3', '拉力为主'];

const GAMES = [
  {
    id: 'iracing',
    name: 'iRacing',
    summary: '官方赛季、Rating、耐力赛和结构化多人体验',
    tabs: {
      newbie: [
        '先跑 MX-5 和 GR86，优先把赛道熟悉度提上来。',
        '新手不要急着追求 iRating，先把 incident 控下来。'
      ],
      settings: [
        'FFB 建议先避免削波，再按车型微调细节。',
        '超宽屏和三屏建议把视角按真实坐姿重新标定。'
      ],
      mods: [
        'iRacing 不走传统 MOD 路线，更适合做 UI 与外设工具整理。'
      ],
      online: [
        '推荐关注固定 GT3、IMSA 和 Rookie Mazda 服务器时段。'
      ],
      support: [
        '常见问题集中在掉帧、语音、踏板死区和黑旗规则。'
      ]
    }
  },
  {
    id: 'acc',
    name: 'ACC',
    summary: 'GT3 / GT4 体验成熟，调校和长距离讨论氛围强',
    tabs: {
      newbie: [
        '先从 Monza、Spa、Barcelona 这种高频赛道入门。',
        '新手先练胎温和刹车释放，不要先卷 setup。'
      ],
      settings: [
        '转向锁、踏板曲线和 TC/ABS 档位是最常见入门问题。',
        '推荐把 setup 分享做成结构化字段上传。'
      ],
      mods: [
        'ACC MOD 不算主线，但 HUD、涂装和工具类需求很稳定。'
      ],
      online: [
        '可沉淀常用联机房、LFM 入口和每周热门排位时段。'
      ],
      support: [
        '掉线、无法进房、方向盘识别和更新兼容是高频反馈。'
      ]
    }
  },
  {
    id: 'lmu',
    name: 'Le Mans Ultimate',
    summary: 'WEC 与耐力赛规则天然适合做战术和复盘沉淀',
    tabs: {
      newbie: ['重点做耐力赛流程、蓝旗礼让和 traffic 管理入门。'],
      settings: ['建议单独整理混动能量、轮胎和夜赛可视化参数。'],
      mods: ['工具链还在生长期，适合做资源导航而非深 MOD 社区。'],
      online: ['主推周赛、车队招募和夜赛时段推荐。'],
      support: ['热点在性能优化、网络同步和赛事稳定性。']
    }
  },
  {
    id: 'wrc',
    name: 'EA WRC',
    summary: '拉力玩家关注手刹、路书、路感和连续练习',
    tabs: {
      newbie: ['新手最先要解决的是节奏和视线，不是极限推。'],
      settings: ['推荐独立维护手刹、序列挡、方向盘锁角模板。'],
      mods: ['可沉淀 liveries、音效和视觉包整合帖。'],
      online: ['俱乐部招募和阶段赛约跑最适合做增长入口。'],
      support: ['高频问题集中在外设识别、手刹曲线和稳定性。']
    }
  }
] as const;

const LAP_FILTERS = {
  games: ['iRacing', 'ACC', 'Le Mans Ultimate', 'EA WRC'],
  tracks: ['Monza', 'Spa', 'Suzuka', 'Bathurst'],
  cars: ['GT3', 'F3', 'Hypercar', 'Rally1'],
  assists: ['全关闭', '轻辅助', '默认辅助']
};

const LAP_LEADERBOARD = [
  { driver: 'LateBrake77', game: 'ACC', track: 'Monza', car: 'Ferrari 296 GT3', lap: '1:46.922', assist: '轻辅助' },
  { driver: 'CleanExit', game: 'iRacing', track: 'Spa', car: 'Dallara F3', lap: '2:09.441', assist: '全关闭' },
  { driver: 'RainMaster', game: 'Le Mans Ultimate', track: 'Suzuka', car: 'Hypercar', lap: '1:38.275', assist: '默认辅助' }
];

const DAILY_CHALLENGES = [
  { title: '今日热圈', combo: 'ACC · Monza · Ferrari 296 GT3', goal: '目标 1:47.500 内', players: '842 人参与' },
  { title: '周末拉力挑战', combo: 'EA WRC · Finland · Rally1', goal: '无大失误完赛', players: '316 人参与' }
];

const EVENT_BOARDS = [
  { title: '线上联赛', subtitle: '固定赛季、积分榜、赛后战报', action: '查看联赛' },
  { title: '练习赛', subtitle: '约跑、陪练、赛道熟悉度提升', action: '进入练习' },
  { title: '每日挑战', subtitle: '固定游戏 + 赛道 + 车型', action: '马上刷圈' },
  { title: '车队招募', subtitle: '找队友、找工程师、找耐力搭档', action: '查看招募' }
];

const TEAM_RECRUITMENTS = [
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
  const [currentHero, setCurrentHero] = useState(0);
  const [section, setSection] = useState<SimSection>('home');
  const [equipmentCategory, setEquipmentCategory] = useState<EquipmentCategory>('base');
  const [selectedGame, setSelectedGame] = useState<(typeof GAMES)[number] | null>(null);
  const [gameTab, setGameTab] = useState<GameTab>('newbie');
  const [lapGameFilter, setLapGameFilter] = useState('ACC');
  const [lapTrackFilter, setLapTrackFilter] = useState('Monza');
  const [lapCarFilter, setLapCarFilter] = useState('GT3');
  const [lapAssistFilter, setLapAssistFilter] = useState('轻辅助');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % SIM_HEROES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section, selectedGame]);

  const hero = SIM_HEROES[currentHero];
  const filteredEquipment = EQUIPMENT_LIBRARY[equipmentCategory];
  const filteredLaps = LAP_LEADERBOARD.filter((item) => {
    return item.game === lapGameFilter && item.track === lapTrackFilter && item.car.includes(lapCarFilter) && item.assist === lapAssistFilter;
  });

  const renderSectionHeader = (title: string, description: string) => (
    <div className="glass-morphism rounded-[2rem] p-5 border border-white/80">
      <p className="text-[10px] font-black text-racing-blue uppercase tracking-[0.25em]">Simulation</p>
      <h2 className="text-2xl font-display font-black italic text-slate-900 mt-2">{title}</h2>
      <p className="text-[12px] font-bold text-slate-500 leading-relaxed mt-2">{description}</p>
    </div>
  );

  const renderHome = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {[
          { title: '关注动态', text: '你的主队、主车手、主设备和主游戏统一回流。', icon: Users, tone: 'text-blue-500' },
          { title: '热门帖子', text: '结构化帖子优先浮出，避免信息垃圾堆。', icon: FileText, tone: 'text-amber-500' },
          { title: '热门圈速', text: '热圈挑战和排行榜直接带讨论。', icon: Trophy, tone: 'text-racing-red' },
          { title: '联赛招募', text: '找车队、找练习赛、找耐力搭档。', icon: Flag, tone: 'text-green-500' }
        ].map((card) => (
          <div key={card.title} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
            <card.icon className={`w-5 h-5 ${card.tone}`} />
            <h4 className="text-[13px] font-black text-slate-900 mt-4">{card.title}</h4>
            <p className="text-[10px] text-slate-400 font-bold leading-relaxed mt-1">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">热门圈速 Hot Laps</h3>
          <button onClick={() => setSection('laps')} className="text-[10px] font-bold text-racing-blue">去刷圈</button>
        </div>
        <div className="space-y-3">
          {LAP_LEADERBOARD.slice(0, 3).map((lap, index) => (
            <button
              key={`${lap.driver}-${lap.track}`}
              onClick={() => {
                setSection('laps');
                setLapGameFilter(lap.game);
                setLapTrackFilter(lap.track);
                setLapAssistFilter(lap.assist);
                setLapCarFilter(lap.car.includes('GT3') ? 'GT3' : lap.car.includes('F3') ? 'F3' : lap.car.includes('Hypercar') ? 'Hypercar' : 'Rally1');
              }}
              className="w-full glass-morphism rounded-[1.5rem] p-4 flex items-center gap-4 border border-white/80 shadow-premium text-left active:scale-[0.99] transition-all"
            >
              <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center flex-none">
                <span className="text-[12px] font-black text-racing-red">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="flex-1">
                <p className="text-[12px] font-black text-slate-900 italic">{lap.driver}</p>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{lap.game} · {lap.track} · {lap.car}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-black text-slate-900 mono-data">{lap.lap}</p>
                <p className="text-[9px] text-slate-400 font-bold mt-1">{lap.assist}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">联赛招募 League Recruiting</h3>
          <button onClick={() => setSection('events')} className="text-[10px] font-bold text-racing-blue">看更多</button>
        </div>
        <div className="space-y-3">
          {TEAM_RECRUITMENTS.map((team) => (
            <button
              key={team.team}
              onClick={() => setSection('events')}
              className="w-full glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium text-left active:scale-[0.99] transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-black text-slate-900">{team.team}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{team.game} · {team.need}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300" />
              </div>
              <p className="text-[10px] text-slate-500 font-bold mt-3">{team.note}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">设备讨论精选 Equipment Picks</h3>
          <button onClick={() => setSection('equipment')} className="text-[10px] font-bold text-racing-blue">去看设备</button>
        </div>
        <div className="space-y-3">
          {RIG_SHOWCASE.map((rig) => (
            <button
              key={rig.title}
              onClick={() => setSection('equipment')}
              className="w-full glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium text-left active:scale-[0.99] transition-all"
            >
              <p className="text-[11px] font-black text-racing-blue uppercase tracking-widest">{rig.user}</p>
              <h4 className="text-[14px] font-display font-black italic text-slate-900 mt-2">{rig.title}</h4>
              <p className="text-[10px] text-slate-500 font-bold mt-2">{rig.gear}</p>
              <p className="text-[9px] text-slate-400 font-bold mt-3">{rig.likes} 喜欢</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEquipment = () => (
    <div className="space-y-6">
      {renderSectionHeader('设备', '围绕设备怎么买、怎么装、怎么兼容、怎么调来组织内容。')}

      <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1">
        {EQUIPMENT_CATEGORIES.map((item) => (
          <button
            key={item.id}
            onClick={() => setEquipmentCategory(item.id)}
            className={`min-w-[120px] p-4 rounded-[1.5rem] border text-left transition-all ${equipmentCategory === item.id ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
          >
            <p className="text-[11px] font-black">{item.label}</p>
            <p className={`text-[9px] font-bold mt-2 ${equipmentCategory === item.id ? 'text-white/60' : 'text-slate-400'}`}>{item.hint}</p>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">设备库 Library</h3>
          <Search className="w-4 h-4 text-slate-300" />
        </div>
        <div className="space-y-3">
          {filteredEquipment.map((item) => (
            <div key={item.name} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-[14px] font-display font-black italic text-slate-900">{item.name}</h4>
                  <p className="text-[10px] text-slate-500 font-bold mt-2">{item.fit}</p>
                </div>
                <span className="text-[13px] font-black text-racing-red mono-data">{item.price}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {item.specs.map((spec) => (
                  <span key={spec} className="px-2.5 py-1 rounded-full bg-slate-100 text-[9px] font-bold text-slate-500 border border-slate-200">{spec}</span>
                ))}
              </div>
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
            </div>
          ))}
        </div>
      </div>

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
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">买前咨询 Pre-Buy</h3>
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
          {renderSectionHeader('游戏', '每个游戏都有自己的内容池，再按新手、设置、联机和问题反馈沉淀。')}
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
                    <p className="text-[10px] text-slate-500 font-bold mt-2">{game.summary}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300" />
                </div>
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
      </div>
    );
  };

  const renderLaps = () => (
    <div className="space-y-6">
      {renderSectionHeader('圈速', '按游戏、赛道、车型、辅助开关筛选成绩，同时挂每日挑战和复盘帖。')}

      <div className="space-y-4">
        {[
          { title: '游戏', items: LAP_FILTERS.games, value: lapGameFilter, setter: setLapGameFilter },
          { title: '赛道', items: LAP_FILTERS.tracks, value: lapTrackFilter, setter: setLapTrackFilter },
          { title: '车型', items: LAP_FILTERS.cars, value: lapCarFilter, setter: setLapCarFilter },
          { title: '辅助', items: LAP_FILTERS.assists, value: lapAssistFilter, setter: setLapAssistFilter }
        ].map((group) => (
          <div key={group.title} className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] px-1">{group.title}</p>
            <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1">
              {group.items.map((item) => (
                <button
                  key={item}
                  onClick={() => group.setter(item)}
                  className={`px-4 py-3 rounded-full border text-[10px] font-black whitespace-nowrap transition-all ${group.value === item ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">排行榜 Leaderboard</h3>
          <BarChart3 className="w-4 h-4 text-slate-300" />
        </div>
        <div className="space-y-3">
          {(filteredLaps.length > 0 ? filteredLaps : LAP_LEADERBOARD).map((lap, index) => (
            <div key={`${lap.driver}-${lap.track}-${lap.lap}`} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center flex-none">
                <span className="text-[12px] font-black text-racing-red">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="flex-1">
                <p className="text-[12px] font-black text-slate-900 italic">{lap.driver}</p>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{lap.game} · {lap.track} · {lap.car}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-black text-slate-900 mono-data">{lap.lap}</p>
                <p className="text-[9px] text-slate-400 font-bold mt-1">{lap.assist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">每日挑战 Daily Challenge</h3>
        <div className="space-y-3">
          {DAILY_CHALLENGES.map((item) => (
            <div key={item.title} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
              <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{item.title}</p>
              <h4 className="text-[14px] font-display font-black italic text-slate-900 mt-2">{item.combo}</h4>
              <p className="text-[10px] text-slate-500 font-bold mt-2">{item.goal}</p>
              <p className="text-[9px] text-slate-400 font-bold mt-3">{item.players}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEvents = () => (
    <div className="space-y-6">
      {renderSectionHeader('赛事', '围绕线上联赛、练习赛、每日挑战和车队招募组织模拟玩家活动。')}

      <div className="grid grid-cols-2 gap-4">
        {EVENT_BOARDS.map((item) => (
          <div key={item.title} className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium">
            <Calendar className="w-5 h-5 text-racing-red" />
            <h4 className="text-[13px] font-black text-slate-900 mt-4">{item.title}</h4>
            <p className="text-[10px] text-slate-500 font-bold mt-2 leading-relaxed">{item.subtitle}</p>
            <p className="text-[10px] font-black text-racing-blue mt-4">{item.action}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">车队招募 Team Recruiting</h3>
        <div className="space-y-3">
          {TEAM_RECRUITMENTS.map((team) => (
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
        <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">赛后战报 Auto Recap</p>
        <h4 className="text-[16px] font-display font-black italic text-slate-900 mt-3">联赛结束后自动生成成绩卡、事故节点和讨论帖入口</h4>
        <p className="text-[10px] text-slate-500 font-bold leading-relaxed mt-3">这部分会是模拟区和普通论坛拉开差距的地方，尤其适合耐力赛和小队联赛。</p>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      {renderSectionHeader('我的', '把个人设备、常玩游戏、圈速水平和所属车队沉淀成一个对外可展示的个人车库页。')}

      <div className="glass-morphism rounded-[2rem] p-5 border border-white/80 shadow-premium">
        <p className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{PROFILE_SUMMARY.rank}</p>
        <h3 className="text-2xl font-display font-black italic text-slate-900 mt-2">{PROFILE_SUMMARY.name}</h3>
        <p className="text-[10px] text-slate-500 font-bold mt-3">所属车队：{PROFILE_SUMMARY.team}</p>
        <p className="text-[10px] text-slate-500 font-bold mt-1">最好成绩：{PROFILE_SUMMARY.best}</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 px-1">个人车库 Garage</h3>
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
          <h4 className="text-[13px] font-black text-slate-900 mt-4">设置模板</h4>
          <p className="text-[10px] text-slate-500 font-bold leading-relaxed mt-2">入门 / 进阶 / 竞技 三档预设</p>
        </div>
      </div>
    </div>
  );

  const renderCurrentSection = () => {
    if (section === 'home') return renderHome();
    if (section === 'equipment') return renderEquipment();
    if (section === 'games') return renderGames();
    if (section === 'laps') return renderLaps();
    if (section === 'events') return renderEvents();
    return renderProfile();
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="relative h-60 rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/80">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <img src={hero.image} className="w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent" />
            <div className="absolute left-6 right-6 bottom-6">
              <span className="text-[10px] font-black uppercase bg-racing-blue/90 backdrop-blur-md text-white px-3 py-1 rounded-full inline-block shadow-lg border border-white/20 tracking-widest">{hero.tag}</span>
              <h2 className="text-2xl font-display font-black italic text-white leading-tight mt-4">{hero.title}</h2>
              <p className="text-[11px] text-white/80 font-bold mt-2 leading-relaxed">{hero.subtitle}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
        {SIM_SECTIONS.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setSection(item.id);
              if (item.id !== 'games') {
                setSelectedGame(null);
              }
            }}
            className={`px-4 py-3 rounded-full border flex items-center gap-2 text-[10px] font-black whitespace-nowrap transition-all ${section === item.id ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
          >
            <item.icon className="w-3.5 h-3.5" />
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${section}-${selectedGame?.id || 'root'}-${gameTab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="space-y-6"
        >
          {renderCurrentSection()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
