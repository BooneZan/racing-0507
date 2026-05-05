import { RacingEntity, NewsItem, RaceEvent, GearItem, DriverStanding, RaceSeries, TeamData, SimSetup } from './types';

export const MOCK_RACE_SERIES: RaceSeries[] = [
  { id: 'f1', name: 'Formula 1', logo: 'F1', description: '世界一级方程式锦标赛' },
  { id: 'motogp', name: 'MotoGP', logo: 'Moto', description: '世界摩托车锦标赛' },
  { id: 'nascar', name: 'NASCAR Cup', logo: 'Cup', description: '北美房车椭圆赛旗舰系列' },
  { id: 'indycar', name: 'IndyCar', logo: 'INDY', description: '北美开放轮旗舰赛事' },
  { id: 'wec', name: 'WEC', logo: 'WEC', description: '世界耐力锦标赛' },
  { id: 'imsa', name: 'IMSA', logo: 'IMSA', description: '北美跑车耐力锦标赛' },
  { id: 'fe', name: 'Formula E', logo: 'FE', description: '世界电动方程式' },
  { id: 'wrc', name: 'WRC', logo: 'WRC', description: '世界拉力锦标赛' },
  { id: 'f2', name: 'F2 / F3', logo: 'F2', description: '通往 F1 的青年方程式阶梯' },
  { id: 'dtm', name: 'DTM', logo: 'DTM', description: '德国 GT 房车赛事' },
  { id: 'supercars', name: 'Supercars', logo: 'V8', description: '澳洲 Supercars 锦标赛' },
];

export const MOCK_FOCUS_ENTITIES: RacingEntity[] = [
  { 
    id: 'f1-ferrari', 
    seriesId: 'f1', 
    name: 'Scuderia Ferrari', 
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=200', 
    color: '#EF3333', 
    type: 'TEAM',
    founded: '1929',
    headquarters: 'Maranello, Italy',
    championships: 16,
    recentRank: 'P3 (2023)',
    bio: 'The most successful and oldest team in Formula 1 history, symbolizing the Prancing Horse.'
  },
  { 
    id: 'f1-redbull', 
    seriesId: 'f1', 
    name: 'Oracle Red Bull', 
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=200', 
    color: '#0600EF', 
    type: 'TEAM',
    founded: '2005',
    headquarters: 'Milton Keynes, UK',
    championships: 6,
    recentRank: 'P1 (2023)',
    bio: 'Known for their high-performance philosophy and dominance in the hybrid era.'
  },
  { 
    id: 'f1-mclaren', 
    seriesId: 'f1', 
    name: 'McLaren F1', 
    image: 'https://images.unsplash.com/photo-1624396115567-33621980d28d?auto=format&fit=crop&q=80&w=200', 
    color: '#FF8700', 
    type: 'TEAM',
    founded: '1963',
    headquarters: 'Woking, UK',
    championships: 8,
    recentRank: 'P4 (2023)',
    bio: 'Passionate innovators and competitors, McLaren remains a titan of Woking.'
  },
  { 
    id: 'dr-leclerc', 
    seriesId: 'f1', 
    name: 'Charles Leclerc', 
    image: 'https://images.unsplash.com/photo-1574706182522-202044ccdec7?auto=format&fit=crop&q=80&w=200', 
    color: '#EF3333', 
    type: 'DRIVER',
    dob: '1997-10-16',
    nationality: 'Monégasque',
    championships: 0,
    recentRank: 'P5 (2023)',
    bio: 'Ferrari\'s golden boy and a qualifying specialist from the streets of Monte Carlo.'
  },
  { 
    id: 'dr-hamilton', 
    seriesId: 'f1', 
    name: 'Lewis Hamilton', 
    image: 'https://images.unsplash.com/photo-1574706182522-202044ccdec7?auto=format&fit=crop&q=80&w=200', 
    color: '#00D2BE', 
    type: 'DRIVER',
    dob: '1985-01-07',
    nationality: 'British',
    championships: 7,
    recentRank: 'P3 (2023)',
    bio: 'Often cited as the greatest of all time, holds multiple records in F1 history.'
  },
  {
    id: 'dr-verstappen',
    seriesId: 'f1',
    name: 'Max Verstappen',
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=200',
    color: '#0600EF',
    type: 'DRIVER',
    dob: '1997-09-30',
    nationality: 'Dutch',
    championships: 3,
    recentRank: 'P1 (2023)',
    bio: 'Red Bull lead driver known for high precision race pace and aggressive racecraft.'
  },
  {
    id: 'dr-norris',
    seriesId: 'f1',
    name: 'Lando Norris',
    image: 'https://images.unsplash.com/photo-1624396115567-33621980d28d?auto=format&fit=crop&q=80&w=200',
    color: '#FF8700',
    type: 'DRIVER',
    dob: '1999-11-13',
    nationality: 'British',
    championships: 0,
    recentRank: 'P2 (2023)',
    bio: 'McLaren driver with strong qualifying speed and growing race-winning form.'
  },
  {
    id: 'dr-piastri',
    seriesId: 'f1',
    name: 'Oscar Piastri',
    image: 'https://images.unsplash.com/photo-1624396115567-33621980d28d?auto=format&fit=crop&q=80&w=200',
    color: '#FF8700',
    type: 'DRIVER',
    dob: '2001-04-06',
    nationality: 'Australian',
    championships: 0,
    recentRank: 'P4 (2023)',
    bio: 'McLaren driver with calm race execution and a clean technical feedback style.'
  },
  {
    id: 'wec-toyota',
    seriesId: 'wec',
    name: 'Toyota Gazoo Racing',
    image: 'https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=200',
    color: '#DC2626',
    type: 'TEAM',
    founded: '2012',
    headquarters: 'Cologne, Germany',
    championships: 5,
    recentRank: 'P1 (WEC)',
    bio: 'Factory endurance team with deep hybrid prototype experience.'
  },
  {
    id: 'wec-ferrari',
    seriesId: 'wec',
    name: 'Ferrari AF Corse',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=200',
    color: '#EF3333',
    type: 'TEAM',
    founded: '2023',
    headquarters: 'Maranello, Italy',
    championships: 1,
    recentRank: 'P2 (WEC)',
    bio: 'Ferrari hypercar programme focused on Le Mans and WEC overall wins.'
  },
  {
    id: 'fe-porsche',
    seriesId: 'fe',
    name: 'TAG Heuer Porsche FE',
    image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?auto=format&fit=crop&q=80&w=200',
    color: '#111827',
    type: 'TEAM',
    founded: '2019',
    headquarters: 'Weissach, Germany',
    championships: 0,
    recentRank: 'P2 (FE)',
    bio: 'Formula E works team known for efficient race energy management.'
  },
  {
    id: 'motogp-ducati',
    seriesId: 'motogp',
    name: 'Ducati Lenovo Team',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=200',
    color: '#B91C1C',
    type: 'TEAM',
    founded: '2003',
    headquarters: 'Bologna, Italy',
    championships: 3,
    recentRank: 'P1 (MotoGP)',
    bio: 'MotoGP factory team with a strong aero and power-unit development culture.'
  }
];

export const MOCK_CAROUSEL: NewsItem[] = [
  {
    id: 'c1',
    title: '重磅！纽维确认签约法拉利，2025开启新篇章',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=600',
    time: '刚刚',
    source: '官方发布',
    tags: ['转会', 'F1']
  },
  {
    id: 'c2',
    title: 'Moza R5 升级包发布：支持全新力反馈算法',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=600',
    time: '1小时前',
    source: '模拟赛车周刊',
    tags: ['装备', '模拟赛车']
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: '【战报】勒克莱尔在蒙扎捍卫荣耀，法拉利主场夺冠！',
    summary: '从直道尾速、轮胎衰退和进站窗口复盘法拉利的主场胜利。',
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=400',
    time: '2小时前',
    source: '五星体育',
    category: '战报',
    tags: ['F1', '意大利大奖赛', '法拉利']
  },
  {
    id: '2',
    title: 'Moza R3 基座初体验：Xbox首款直驱真的香吗？',
    summary: '围绕预算、平台兼容、扭矩需求和新手上手成本给出购买建议。',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=400',
    time: '5小时前',
    source: '模拟器之家',
    category: '模拟',
    tags: ['模拟赛车', '装备', '测评']
  },
  {
    id: '3',
    title: '多宁顿单次买断制！iRacing 赛季重大改革预览',
    summary: '整理赛季更新、内容购买方式和联赛组织者最需要关注的变化。',
    image: 'https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=400',
    time: '8小时前',
    source: 'iRacing 资讯',
    category: '游戏',
    tags: ['游戏', '模拟赛车', 'iRacing']
  },
  {
    id: '4',
    title: '技术观察：低阻尾翼与底板边缘升级如何影响蒙扎调校',
    summary: '把升级件拆成尾速、轮胎热管理和排位单圈三个维度。',
    image: 'https://images.unsplash.com/photo-1566024164372-0281f1133aa6?auto=format&fit=crop&q=80&w=400',
    time: '今天',
    source: '技术台',
    category: '技术',
    tags: ['F1', '技术', '升级包']
  },
  {
    id: '5',
    title: 'WEC 新手指南：Hypercar、GT3 和分组排名到底怎么看？',
    summary: '用组别、BoP、车手分段和长距离策略解释耐力赛的核心看点。',
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=400',
    time: '今天',
    source: '耐力频道',
    category: '基础',
    tags: ['WEC', '基础信息', '耐力赛']
  },
  {
    id: '6',
    title: 'MotoGP 赛后评分：冲刺赛稳定性比单圈爆发更决定周日排名',
    summary: '按起步、轮胎保存、缠斗质量和失误责任拆出车手评分。',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=400',
    time: '昨天',
    source: '两轮观察',
    category: '评分',
    tags: ['MOTOGP', '赛后评分']
  },
  {
    id: '7',
    title: 'Formula E 城市赛策略：能量管理与 Attack Mode 的窗口选择',
    summary: '适合新手理解电动方程式和传统开放轮赛事的区别。',
    image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?auto=format&fit=crop&q=80&w=400',
    time: '2天前',
    source: '电动方程式',
    category: '策略',
    tags: ['FE', '技术', '基础信息']
  },
  {
    id: '8',
    title: 'NASCAR 周末指南：Stage 积分、季后赛和重启攻防怎么一起看',
    summary: '用一张观赛清单解释房车椭圆赛的节奏和争议点。',
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=400',
    time: '2天前',
    source: '北美赛车',
    category: '基础',
    tags: ['NASCAR', '基础信息']
  },
  {
    id: '9',
    title: 'IndyCar 入门：为什么黄旗和燃油圈数会改变整场比赛',
    summary: '从印第 500 到街道赛，解释北美开放轮赛事最常见的策略逻辑。',
    image: 'https://images.unsplash.com/photo-1562061172-75c737c6522f?auto=format&fit=crop&q=80&w=400',
    time: '昨天',
    source: '北美赛车',
    category: '深度',
    tags: ['INDYCAR', '基础信息']
  }
];

export const MOCK_VIDEO_ITEMS = [
  { id: 'v1', seriesId: 'f1', title: '排位赛关键圈回放：杆位圈哪里赢了', type: '赛后回顾', driver: 'Lando Norris', team: 'McLaren', event: '意大利大奖赛', location: '蒙扎', date: '今天', duration: '03:42' },
  { id: 'v2', seriesId: 'f1', title: '领队采访：法拉利升级包的真实收益', type: '采访', driver: 'Charles Leclerc', team: 'Ferrari', event: '意大利大奖赛', location: '蒙扎', date: '昨天', duration: '05:18' },
  { id: 'v3', seriesId: 'motogp', title: 'MotoGP 起步与第一弯慢镜头分析', type: '短片', driver: 'Francesco Bagnaia', team: 'Ducati', event: '圣马力诺大奖赛', location: '米萨诺', date: '昨天', duration: '02:26' },
  { id: 'v4', seriesId: 'wec', title: '耐力赛进站换人流程：为什么会影响一小时后的排名', type: '技术视频', driver: 'Toyota #7', team: 'Toyota Gazoo Racing', event: '富士 6 小时', location: '富士', date: '本周', duration: '04:09' },
];

export const MOCK_PHOTO_GALLERIES = [
  { id: 'p1', seriesId: 'f1', title: '意大利大奖赛周五围场图集', event: '意大利大奖赛', date: '周五', count: 64, cover: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=400' },
  { id: 'p2', seriesId: 'f1', title: '意大利大奖赛排位日高清图', event: '意大利大奖赛', date: '周六', count: 88, cover: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=400' },
  { id: 'p3', seriesId: 'wec', title: '富士耐力赛维修区与夜间练习', event: '富士 6 小时', date: '周五', count: 52, cover: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=400' },
  { id: 'p4', seriesId: 'motogp', title: '米萨诺倾角瞬间精选', event: '圣马力诺大奖赛', date: '周六', count: 71, cover: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=400' },
];

export const MOCK_RESULT_PACKS = [
  {
    raceId: 'f1-italy',
    tabs: {
      race: [
        { pos: '1', driver: 'Charles Leclerc', team: 'Ferrari', laps: '53', time: '1:14:40.727', avg: '245.3 km/h', stops: '1', points: '25', chassis: 'SF-24', engine: 'Ferrari', reason: '' },
        { pos: '2', driver: 'Lando Norris', team: 'McLaren', laps: '53', time: '+2.664', avg: '245.1 km/h', stops: '1', points: '18', chassis: 'MCL38', engine: 'Mercedes', reason: '' },
        { pos: '3', driver: 'Oscar Piastri', team: 'McLaren', laps: '53', time: '+6.153', avg: '244.9 km/h', stops: '1', points: '15', chassis: 'MCL38', engine: 'Mercedes', reason: '' },
      ],
      qualifying: [
        { pos: '1', driver: 'Lando Norris', team: 'McLaren', laps: 'Q3', time: '1:19.327', avg: '262.9 km/h', stops: '-', points: '-', chassis: 'MCL38', engine: 'Mercedes', reason: 'Pole' },
        { pos: '2', driver: 'Oscar Piastri', team: 'McLaren', laps: 'Q3', time: '+0.109', avg: '262.5 km/h', stops: '-', points: '-', chassis: 'MCL38', engine: 'Mercedes', reason: '' },
        { pos: '3', driver: 'Charles Leclerc', team: 'Ferrari', laps: 'Q3', time: '+0.134', avg: '262.3 km/h', stops: '-', points: '-', chassis: 'SF-24', engine: 'Ferrari', reason: '' },
      ],
      sprint: [
        { pos: '1', driver: 'Max Verstappen', team: 'Red Bull Racing', laps: '19', time: '31:31.383', avg: '210.4 km/h', stops: '0', points: '8', chassis: 'RB20', engine: 'Honda RBPT', reason: '' },
      ],
      fastest: [
        { pos: '1', driver: 'Lewis Hamilton', team: 'Mercedes', laps: '49', time: '1:21.046', avg: '257.3 km/h', stops: '-', points: '1', chassis: 'W15', engine: 'Mercedes', reason: 'Fastest Lap' },
      ],
      pit: [
        { pos: '1', driver: 'Ferrari Pit Crew', team: 'Ferrari', laps: 'Lap 23', time: '2.23s', avg: '-', stops: '1', points: '-', chassis: '-', engine: '-', reason: '最佳维修站' },
      ],
      tires: [
        { pos: '1', driver: 'Charles Leclerc', team: 'Ferrari', laps: 'M 23 / H 30', time: 'Medium -> Hard', avg: '-', stops: '1', points: '-', chassis: '-', engine: '-', reason: '一停策略' },
      ],
    },
  },
  {
    raceId: 'wec-fuji',
    tabs: {
      race: [
        { pos: '1', driver: 'Toyota #7', team: 'Toyota Gazoo Racing', laps: '219', time: '6:00:52.104', avg: '166.8 km/h', stops: '7', points: '38', chassis: 'GR010 Hybrid', engine: 'Toyota', reason: '' },
        { pos: '2', driver: 'Ferrari #51', team: 'Ferrari AF Corse', laps: '219', time: '+18.772', avg: '166.7 km/h', stops: '7', points: '27', chassis: '499P', engine: 'Ferrari', reason: '' },
      ],
      qualifying: [],
      sprint: [],
      fastest: [],
      pit: [],
      tires: [],
    },
  },
];

export const MOCK_LIVE_UPDATES = [
  { id: 'l1', seriesId: 'f1', lap: 'L42', time: '21:44', type: '超车', text: '勒克莱尔在一号弯防守成功，诺里斯仍保持 1.2 秒差距。' },
  { id: 'l2', seriesId: 'f1', lap: 'L39', time: '21:39', type: '调查', text: '赛会记录 55 号赛车与 81 号赛车的一号弯事件，赛后调查。' },
  { id: 'l3', seriesId: 'f1', lap: 'L31', time: '21:27', type: '进站', text: '法拉利完成一停，换上硬胎，出站位置保持在 McLaren 之前。' },
  { id: 'l4', seriesId: 'wec', lap: 'H3', time: '13:18', type: '换人', text: 'Toyota #7 完成车手轮换，长距离节奏仍领先同组 12 秒。' },
];

export const MOCK_DRIVER_RATINGS = [
  { seriesId: 'f1', driver: 'Charles Leclerc', team: 'Ferrari', readerScore: 9.2, votes: 2841, rank: 1 },
  { seriesId: 'f1', driver: 'Lando Norris', team: 'McLaren', readerScore: 8.8, votes: 2316, rank: 2 },
  { seriesId: 'f1', driver: 'Oscar Piastri', team: 'McLaren', readerScore: 8.4, votes: 1854, rank: 3 },
  { seriesId: 'motogp', driver: 'Francesco Bagnaia', team: 'Ducati Lenovo', readerScore: 8.9, votes: 972, rank: 1 },
  { seriesId: 'wec', driver: 'Toyota #7 Crew', team: 'Toyota Gazoo Racing', readerScore: 8.6, votes: 684, rank: 1 },
];

export const MOCK_STANDINGS: DriverStanding[] = [
  { position: 1, driver: 'M. Verstappen', team: 'Red Bull Racing', points: 303, trend: 'steady' },
  { position: 2, driver: 'L. Norris', team: 'McLaren', points: 241, trend: 'up' },
  { position: 3, driver: 'C. Leclerc', team: 'Ferrari', points: 217, trend: 'up' },
  { position: 4, driver: 'O. Piastri', team: 'McLaren', points: 197, trend: 'up' },
];

export const MOCK_TEAMS: TeamData[] = [
  { id: 'ferrari', name: 'Scuderia Ferrari HP', logo: 'SF', base: 'Maranello, Italy', drivers: ['Charles Leclerc', 'Carlos Sainz'], championships: 16, color: '#EF3333', carImage: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=400' },
  { id: 'redbull', name: 'Oracle Red Bull Racing', logo: 'RB', base: 'Milton Keynes, UK', drivers: ['Max Verstappen', 'Sergio Perez'], championships: 6, color: '#0600EF', carImage: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=400' },
  { id: 'mclaren', name: 'McLaren Formula 1 Team', logo: 'MCL', base: 'Woking, UK', drivers: ['Lando Norris', 'Oscar Piastri'], championships: 8, color: '#FF8700', carImage: 'https://images.unsplash.com/photo-1624396115567-33621980d28d?auto=format&fit=crop&q=80&w=400' },
];

export const MOCK_RACES: RaceEvent[] = [
  {
    id: 'f1-italy',
    seriesId: 'f1',
    name: '2024 意大利大奖赛',
    circuit: '蒙扎赛道',
    date: '8.30 - 9.1',
    status: 'LIVE',
    trackDetail: {
      length: '5.793 km',
      laps: 53,
      record: { time: '1:21.046', driver: 'Rubens Barrichello', year: 2004 },
      turns: 11,
      difficulty: 4
    },
    sessions: [
      { id: 'fp1', name: '第一节练习赛', time: '周五 19:30', status: 'FINISHED', result: 'P1 Leclerc' },
      { id: 'fp2', name: '第二节练习赛', time: '周五 23:00', status: 'FINISHED', result: 'P1 Hamilton' },
      { id: 'qual', name: '排位赛', time: '周六 22:00', status: 'FINISHED', result: 'Pole Norris' },
      { id: 'race', name: '正赛', time: '周日 21:00', status: 'LIVE' }
    ]
  },
  {
    id: 'f1-singapore',
    seriesId: 'f1',
    name: '2024 新加坡大奖赛',
    circuit: '滨海湾街道赛道',
    date: '9.20 - 9.22',
    status: 'UPCOMING',
    trackDetail: {
      length: '4.940 km',
      laps: 62,
      record: { time: '1:35.867', driver: 'Lewis Hamilton', year: 2023 },
      turns: 19,
      difficulty: 5
    },
    sessions: []
  },
  {
    id: 'wec-fuji',
    seriesId: 'wec',
    name: '富士 6 小时耐力赛',
    circuit: '富士国际赛车场',
    date: '9.13 - 9.15',
    status: 'UPCOMING',
    trackDetail: {
      length: '4.563 km',
      laps: 0,
      record: { time: '1:23.156', driver: 'Toyota GR010 Hybrid', year: 2023 },
      turns: 16,
      difficulty: 4
    },
    sessions: [
      { id: 'fp', name: '自由练习', time: '周五 10:00', status: 'UPCOMING' },
      { id: 'qual', name: 'Hyperpole', time: '周六 14:20', status: 'UPCOMING' },
      { id: 'race', name: '6 小时正赛', time: '周日 11:00', status: 'UPCOMING' }
    ]
  },
  {
    id: 'fe-berlin',
    seriesId: 'fe',
    name: '柏林 E-Prix',
    circuit: 'Tempelhof Airport Circuit',
    date: '7.19 - 7.20',
    status: 'FINISHED',
    trackDetail: {
      length: '2.585 km',
      laps: 43,
      record: { time: '1:05.234', driver: 'Mitch Evans', year: 2024 },
      turns: 15,
      difficulty: 3
    },
    sessions: [
      { id: 'race1', name: 'Race 1', time: '周六 22:00', status: 'FINISHED', result: 'P1 Wehrlein' },
      { id: 'race2', name: 'Race 2', time: '周日 22:00', status: 'FINISHED', result: 'P1 Evans' }
    ]
  },
  {
    id: 'motogp-misano',
    seriesId: 'motogp',
    name: '圣马力诺 MotoGP',
    circuit: '米萨诺世界赛道',
    date: '9.6 - 9.8',
    status: 'UPCOMING',
    trackDetail: {
      length: '4.226 km',
      laps: 27,
      record: { time: '1:31.065', driver: 'Francesco Bagnaia', year: 2021 },
      turns: 16,
      difficulty: 4
    },
    sessions: [
      { id: 'practice', name: '练习赛', time: '周五 16:45', status: 'UPCOMING' },
      { id: 'sprint', name: 'Sprint', time: '周六 21:00', status: 'UPCOMING' },
      { id: 'race', name: '正赛', time: '周日 20:00', status: 'UPCOMING' }
    ]
  },
  {
    id: 'nascar-bristol',
    seriesId: 'nascar',
    name: 'Bristol Night Race',
    circuit: 'Bristol Motor Speedway',
    date: '9.19 - 9.21',
    status: 'UPCOMING',
    trackDetail: {
      length: '0.858 km',
      laps: 500,
      record: { time: '0:14.848', driver: 'Ryan Blaney', year: 2019 },
      turns: 4,
      difficulty: 5
    },
    sessions: [
      { id: 'practice', name: 'Practice', time: '周六 04:30 本地时间', status: 'UPCOMING' },
      { id: 'qual', name: 'Qualifying', time: '周六 05:40 本地时间', status: 'UPCOMING' },
      { id: 'race', name: 'Night Race', time: '周日 07:30 本地时间', status: 'UPCOMING' }
    ]
  },
  {
    id: 'indycar-portland',
    seriesId: 'indycar',
    name: '波特兰大奖赛',
    circuit: 'Portland International Raceway',
    date: '8.23 - 8.25',
    status: 'UPCOMING',
    trackDetail: {
      length: '3.166 km',
      laps: 110,
      record: { time: '0:57.214', driver: 'Will Power', year: 2018 },
      turns: 12,
      difficulty: 3
    },
    sessions: [
      { id: 'practice', name: 'Practice', time: '周六 02:00 本地时间', status: 'UPCOMING' },
      { id: 'qual', name: 'Qualifying', time: '周六 06:30 本地时间', status: 'UPCOMING' },
      { id: 'race', name: 'Race', time: '周一 03:00 本地时间', status: 'UPCOMING' }
    ]
  },
  {
    id: 'imsa-road-atlanta',
    seriesId: 'imsa',
    name: 'Petit Le Mans',
    circuit: 'Road Atlanta',
    date: '10.9 - 10.12',
    status: 'UPCOMING',
    trackDetail: {
      length: '4.088 km',
      laps: 0,
      record: { time: '1:08.552', driver: 'Dane Cameron', year: 2023 },
      turns: 12,
      difficulty: 4
    },
    sessions: [
      { id: 'qual', name: 'Qualifying', time: '周五 04:20 本地时间', status: 'UPCOMING' },
      { id: 'race', name: '10 小时正赛', time: '周六 23:10 本地时间', status: 'UPCOMING' }
    ]
  },
  {
    id: 'wrc-finland',
    seriesId: 'wrc',
    name: '芬兰拉力赛',
    circuit: 'Jyväskylä 特殊赛段群',
    date: '8.1 - 8.4',
    status: 'FINISHED',
    trackDetail: {
      length: '305.69 km',
      laps: 0,
      record: { time: '2:25:41.9', driver: 'Kalle Rovanpera', year: 2023 },
      turns: 5,
      difficulty: 5
    },
    sessions: [
      { id: 'shakedown', name: 'Shakedown', time: '周四 16:00 本地时间', status: 'FINISHED', result: 'P1 Rovanpera' },
      { id: 'power', name: 'Power Stage', time: '周日 18:00 本地时间', status: 'FINISHED', result: 'P1 Neuville' }
    ]
  }
];

export const MOCK_SETUPS: SimSetup[] = [
  { id: 's1', game: 'iRacing', car: 'Dallara F3', track: 'Spa-Francorchamps', author: 'VRS_Dave', difficulty: 'PRO', settings: { 'Tire Pressure': '145 kPa', 'Wing': 'Low' } },
  { id: 's2', game: 'ACC', car: 'Ferrari 296 GT3', track: 'Monza', author: 'CoachDave', difficulty: 'MEDIUM', settings: { 'ABS': '3', 'TC': '4' } },
];

export const MOCK_GEAR: GearItem[] = [
  {
    id: 'g1',
    brand: 'Moza Racing',
    name: 'R12 直驱基座',
    type: '基座',
    price: '¥3999',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400',
    specs: { '扭矩': '12Nm', '材质': '航空级铝合金', '架构': '直驱' }
  },
  {
    id: 'g2',
    brand: 'Simagic',
    name: 'P1000 踏板',
    type: '踏板',
    price: '¥2899',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=400',
    specs: { '传感器': '称重传感器', '结构': '液压可选', '兼容': 'PC' }
  }
];
