import { RacingEntity, NewsItem, RaceEvent, GearItem, DriverStanding, RaceSeries, TeamData, SimSetup } from './types';

export const MOCK_RACE_SERIES: RaceSeries[] = [
  { id: 'f1', name: 'Formula 1', logo: 'F1', description: '世界一级方程式锦标赛' },
  { id: 'wec', name: 'WEC', logo: 'WEC', description: '世界耐力锦标赛' },
  { id: 'fe', name: 'Formula E', logo: 'FE', description: '世界电动方程式' },
  { id: 'motogp', name: 'MotoGP', logo: 'Moto', description: '世界摩托车锦标赛' },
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
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=400',
    time: '2小时前',
    source: '五星体育',
    tags: ['F1', '意大利大奖赛', '法拉利']
  },
  {
    id: '2',
    title: 'Moza R3 基座初体验：Xbox首款直驱真的香吗？',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=400',
    time: '5小时前',
    source: '模拟器之家',
    tags: ['模拟赛车', '装备', '测评']
  },
  {
    id: '3',
    title: '多宁顿单次买断制！iRacing 赛季重大改革预览',
    image: 'https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=400',
    time: '8小时前',
    source: 'iRacing 资讯',
    tags: ['游戏', '模拟赛车', 'iRacing']
  }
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
