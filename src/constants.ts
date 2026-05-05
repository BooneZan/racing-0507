import { RacingEntity, NewsItem, RaceEvent, GearItem, DriverStanding, RaceSeries, TeamData, SimSetup, NewsChannel, SeriesHubInfo, SeriesStandings } from './types';

export const MOCK_RACE_SERIES: RaceSeries[] = [
  { id: 'f1', name: 'Formula 1', logo: 'F1', description: '世界一级方程式锦标赛', region: '全球', level: '开放轮' },
  { id: 'wec', name: 'WEC', logo: 'WEC', description: '世界耐力锦标赛', region: '全球', level: '耐力原型车' },
  { id: 'motogp', name: 'MotoGP', logo: 'Moto', description: '世界摩托车锦标赛', region: '全球', level: '两轮顶级' },
  { id: 'indycar', name: 'IndyCar', logo: 'INDY', description: '北美开放轮旗舰赛事', region: '北美', level: '开放轮' },
  { id: 'nascar', name: 'NASCAR Cup', logo: 'Cup', description: '北美房车椭圆赛旗舰系列', region: '北美', level: 'Stock Car' },
  { id: 'fe', name: 'Formula E', logo: 'FE', description: '世界电动方程式', region: '全球城市', level: '电动开放轮' },
  { id: 'imsa', name: 'IMSA', logo: 'IMSA', description: '北美跑车耐力锦标赛', region: '北美', level: '跑车耐力' },
  { id: 'wrc', name: 'WRC', logo: 'WRC', description: '世界拉力锦标赛', region: '全球', level: '拉力' },
];

export const MOCK_NEWS_CHANNELS: NewsChannel[] = [
  { id: 'breaking', label: '快讯', description: '签约、处罚、升级包、事故调查等高频短消息', count: '24h', accent: '#EF4444' },
  { id: 'analysis', label: '深度', description: '战术复盘、车队节奏、冠军形势和比赛关键转折', count: '12篇', accent: '#F97316' },
  { id: 'tech', label: '技术', description: '空气动力、轮胎、动力单元、模拟器和赛车设定解析', count: '8篇', accent: '#0EA5E9' },
  { id: 'interview', label: '访谈', description: '车手、领队、工程师和赛事运营方的一手观点', count: '6篇', accent: '#8B5CF6' },
  { id: 'media', label: '图片视频', description: '围场图集、排位回放、事故镜头、赛道航拍和集锦', count: '18条', accent: '#14B8A6' },
  { id: 'rating', label: '评分', description: '车手评分、车队评分、策略评分和社区赛后口碑', count: '赛后', accent: '#64748B' },
];

export const MOCK_SERIES_HUBS: SeriesHubInfo[] = [
  {
    seriesId: 'f1',
    slogan: '围场新闻、技术升级、车手市场和大奖赛周末全链路追踪',
    basics: [
      { label: '赛事定位', value: '单座开放轮顶级锦标赛' },
      { label: '周末结构', value: '练习 / 排位 / 冲刺或正赛' },
      { label: '积分重点', value: '车手积分 + 车队积分双榜' },
      { label: '核心资料', value: '赛车升级、轮胎策略、赛道特性' },
    ],
    guideCards: [
      { title: '新手看懂 F1', description: '解释排位、DRS、进站窗口、轮胎配方和安全车。', meta: '基础百科' },
      { title: '技术观察室', description: '按车队整理升级包、底板、尾翼和冷却方案变化。', meta: '技术解析' },
      { title: '车手市场追踪', description: '合同年限、传闻可信度、青训体系和席位空缺。', meta: '转会中心' },
    ],
    media: [
      { type: '图集', title: '维修区与围场精选', meta: '高清图库' },
      { type: '视频', title: '排位关键圈回放', meta: '短视频' },
      { type: '直播', title: '比赛日文字直播', meta: 'Live' },
    ],
  },
  {
    seriesId: 'wec',
    slogan: '从 Hypercar 到 GT3，围绕耐力赛策略、分组和长距离节奏沉淀内容',
    basics: [
      { label: '赛事定位', value: '多组别长距离耐力赛' },
      { label: '核心规则', value: '分组、车手分段、BoP、黄旗程序' },
      { label: '关键数据', value: '长距离稳定性、进站轮换、夜战表现' },
      { label: '代表赛事', value: '勒芒 24 小时与世界耐力分站' },
    ],
    guideCards: [
      { title: 'Hypercar 入门', description: '解释 LMH、LMDh、BoP 和厂队参赛逻辑。', meta: '基础信息' },
      { title: '耐力赛策略', description: '按油耗、轮胎、车手轮换和安全车拆解策略窗口。', meta: '策略课' },
      { title: '勒芒专题', description: '沉淀赛道历史、弯角特点、夜战风险和夺冠故事。', meta: '专题' },
    ],
    media: [
      { type: '图集', title: '勒芒夜战摄影', meta: '高清图库' },
      { type: '视频', title: '进站换人流程', meta: '教学短片' },
      { type: '数据', title: '分组实时排名', meta: 'Live Timing' },
    ],
  },
  {
    seriesId: 'motogp',
    slogan: '两轮顶级赛事的新闻、车手状态、轮胎管理和弯速细节',
    basics: [
      { label: '赛事定位', value: '两轮原型赛车顶级锦标赛' },
      { label: '周末结构', value: '练习 / 排位 / Sprint / 正赛' },
      { label: '关键数据', value: '弯速、刹车稳定、轮胎衰退' },
      { label: '核心资料', value: '车手风格、厂队升级、赛道抓地' },
    ],
    guideCards: [
      { title: 'MotoGP 新手指南', description: '解释排位、Sprint、胎温、倾角和制动区域。', meta: '基础百科' },
      { title: '厂队技术线', description: '整理 Ducati、KTM、Aprilia、Yamaha、Honda 升级方向。', meta: '技术' },
      { title: '车手状态榜', description: '把排位爆发、正赛稳定性和摔车风险拆开看。', meta: '状态追踪' },
    ],
    media: [
      { type: '图集', title: '倾角瞬间精选', meta: '高清图库' },
      { type: '视频', title: '发车与第一弯回放', meta: '短视频' },
      { type: '榜单', title: '赛后车手评分', meta: '社区评分' },
    ],
  },
  {
    seriesId: 'indycar',
    slogan: '椭圆、街道、永久赛道混合赛历，关注策略黄旗和印第 500',
    basics: [
      { label: '赛事定位', value: '北美开放轮旗舰赛事' },
      { label: '赛道类型', value: '椭圆 / 街道 / 永久赛道' },
      { label: '关键数据', value: '黄旗窗口、燃油策略、尾流效率' },
      { label: '代表赛事', value: 'Indianapolis 500' },
    ],
    guideCards: [
      { title: 'IndyCar 看赛入门', description: '解释椭圆排位、燃油圈数、黄旗下策略和重启。', meta: '基础百科' },
      { title: '印第 500 专题', description: '汇总排位周、Bump Day、正赛窗口与冠军故事。', meta: '专题' },
      { title: '北美车手路线', description: '追踪青训、F2 转入、老将席位和新人表现。', meta: '车手库' },
    ],
    media: [
      { type: '视频', title: '重启攻防回放', meta: '短视频' },
      { type: '图集', title: '印第安纳波利斯围场', meta: '图集' },
      { type: '数据', title: '椭圆圈速趋势', meta: '数据' },
    ],
  },
  {
    seriesId: 'nascar',
    slogan: '围绕椭圆攻防、Stage 积分、季后赛和车队策略建立内容入口',
    basics: [
      { label: '赛事定位', value: '北美 Stock Car 顶级系列' },
      { label: '赛制关键词', value: 'Stage、季后赛、黄旗重启' },
      { label: '关键数据', value: '长距离节奏、维修站效率、尾流队列' },
      { label: '内容重点', value: '车手口碑、碰撞争议、策略复盘' },
    ],
    guideCards: [
      { title: 'NASCAR 规则速读', description: '解释 Stage、季后赛晋级、黄旗和加时规则。', meta: '基础百科' },
      { title: '椭圆攻防课', description: '用线路、尾流、推车和重启站位拆解比赛。', meta: '战术' },
      { title: '车手评分榜', description: '赛后把稳定性、侵略性和事故责任分开评分。', meta: '社区' },
    ],
    media: [
      { type: '视频', title: '最后十圈集锦', meta: '短视频' },
      { type: '图集', title: '维修区瞬间', meta: '图集' },
      { type: '直播', title: '黄旗与重启文字直播', meta: 'Live' },
    ],
  },
  {
    seriesId: 'fe',
    slogan: '城市街道、电能管理和 Attack Mode，让电动方程式有独立内容逻辑',
    basics: [
      { label: '赛事定位', value: '电动开放轮世界锦标赛' },
      { label: '关键规则', value: '能量管理、Attack Mode、城市街道' },
      { label: '关键数据', value: '能耗、回收效率、排位分组' },
      { label: '内容重点', value: '策略图、软件升级、城市赛道' },
    ],
    guideCards: [
      { title: '能量管理入门', description: '解释 lift and coast、回收效率和最后阶段的电量窗口。', meta: '基础百科' },
      { title: 'Attack Mode 战术', description: '按赛道和安全车概率分析激活时机。', meta: '策略' },
      { title: '城市赛道档案', description: '沉淀街道布局、抓地变化和超车点。', meta: '赛道库' },
    ],
    media: [
      { type: '图解', title: '电量曲线复盘', meta: '数据图' },
      { type: '视频', title: 'Attack Mode 回放', meta: '短视频' },
      { type: '图集', title: '城市街道围场', meta: '图库' },
    ],
  },
  {
    seriesId: 'imsa',
    slogan: '北美跑车耐力赛，适合把厂队、车型、组别和赛道百科做深',
    basics: [
      { label: '赛事定位', value: '北美跑车耐力锦标赛' },
      { label: '核心组别', value: 'GTP / LMP2 / GTD Pro / GTD' },
      { label: '关键数据', value: '组别交通、进站、轮胎窗口' },
      { label: '代表赛事', value: 'Daytona 24 小时、Sebring 12 小时' },
    ],
    guideCards: [
      { title: 'IMSA 分组指南', description: '解释 GTP、LMP2、GTD Pro 和 GTD 的差异。', meta: '基础百科' },
      { title: '厂队车型库', description: '按 Acura、Porsche、Cadillac、BMW 等整理赛车资料。', meta: '车型库' },
      { title: '耐力经典赛', description: '沉淀 Daytona、Sebring、Road Atlanta 的赛道特征。', meta: '专题' },
    ],
    media: [
      { type: '图集', title: 'Daytona 夜战', meta: '图库' },
      { type: '数据', title: '多组别排名', meta: 'Live Timing' },
      { type: '视频', title: '交通处理案例', meta: '复盘' },
    ],
  },
  {
    seriesId: 'wrc',
    slogan: '拉力赛以赛段、路面、天气和车手笔记为核心，内容节奏完全不同',
    basics: [
      { label: '赛事定位', value: '世界拉力锦标赛' },
      { label: '核心结构', value: '多个特殊赛段累计用时' },
      { label: '关键数据', value: '分段成绩、路面、天气、罚时' },
      { label: '内容重点', value: '赛段地图、车手笔记、事故复盘' },
    ],
    guideCards: [
      { title: '拉力赛看懂指南', description: '解释特殊赛段、领航员、维修区和罚时。', meta: '基础百科' },
      { title: '赛段地图库', description: '按碎石、柏油、雪地整理赛段难点。', meta: '地图' },
      { title: '事故复盘', description: '用天气、路面和笔记节奏分析失误点。', meta: '复盘' },
    ],
    media: [
      { type: '视频', title: '车载视角精选', meta: 'Onboard' },
      { type: '图集', title: '碎石飞跃瞬间', meta: '图库' },
      { type: '数据', title: '赛段分秒差', meta: 'Timing' },
    ],
  },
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
    title: '围场周报：升级包、车手市场与新加坡夜赛节奏预览',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=600',
    time: '刚刚',
    source: '新闻中心',
    tags: ['专题', 'F1']
  },
  {
    id: 'c2',
    title: '耐力赛车指南：从 Hypercar 规则到勒芒策略窗口',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=600',
    time: '1小时前',
    source: '资料库',
    tags: ['WEC', '基础信息']
  },
  {
    id: 'c3',
    title: '周末观赛单：F1、MotoGP、IndyCar 和模拟社区赛一屏追踪',
    image: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&q=80&w=600',
    time: '2小时前',
    source: '赛事日历',
    tags: ['赛程', '多系列']
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: '【战报】法拉利主场节奏回暖，蒙扎长距离速度成为争冠关键',
    summary: '从轮胎退化、直道尾速和进站窗口三条线复盘意大利站。',
    image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=400',
    time: '2小时前',
    source: '新闻中心',
    category: '深度',
    tags: ['F1', '意大利大奖赛', '法拉利', 'analysis']
  },
  {
    id: '2',
    title: 'Moza R3 基座初体验：Xbox首款直驱真的香吗？',
    summary: '围绕预算、平台兼容、扭矩需求和新手上手成本给出购买建议。',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=400',
    time: '5小时前',
    source: '模拟器之家',
    category: '设备评测',
    tags: ['模拟赛车', '装备', '测评']
  },
  {
    id: '3',
    title: '多宁顿单次买断制！iRacing 赛季重大改革预览',
    summary: '整理赛季更新、内容购买方式和联赛组织者最需要关注的变化。',
    image: 'https://images.unsplash.com/photo-1547915707-146aa238805f?auto=format&fit=crop&q=80&w=400',
    time: '8小时前',
    source: 'iRacing 资讯',
    category: '模拟',
    tags: ['游戏', '模拟赛车', 'iRacing']
  },
  {
    id: '4',
    title: 'F1 技术观察：低阻尾翼与底板边缘升级如何影响夜赛调校',
    summary: '把升级件拆成尾速、轮胎热管理和排位单圈三个维度。',
    image: 'https://images.unsplash.com/photo-1566024164372-0281f1133aa6?auto=format&fit=crop&q=80&w=400',
    time: '今天',
    source: '技术台',
    category: '技术',
    tags: ['F1', 'tech', '升级包']
  },
  {
    id: '5',
    title: 'WEC 耐力观察：Hypercar 组别的油耗窗口和换人节奏',
    summary: '用分组交通、油耗窗口和夜战风险帮助新用户看懂耐力赛。',
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=400',
    time: '今天',
    source: '耐力频道',
    category: '基础信息',
    tags: ['WEC', 'analysis', '基础信息']
  },
  {
    id: '6',
    title: 'MotoGP 赛后评分：冲刺赛稳定性比单圈爆发更决定周日排名',
    summary: '按起步、轮胎保存、缠斗质量和失误责任拆出车手评分。',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=400',
    time: '昨天',
    source: '两轮观察',
    category: '评分',
    tags: ['MOTOGP', 'rating', '赛后评分']
  },
  {
    id: '7',
    title: 'IndyCar 入门：为什么黄旗和燃油圈数会改变整场比赛',
    summary: '从印第 500 到街道赛，解释北美开放轮赛事最常见的策略逻辑。',
    image: 'https://images.unsplash.com/photo-1562061172-75c737c6522f?auto=format&fit=crop&q=80&w=400',
    time: '昨天',
    source: '北美赛车',
    category: '基础信息',
    tags: ['INDYCAR', '基础信息', 'analysis']
  },
  {
    id: '8',
    title: 'NASCAR 周末指南：Stage 积分、季后赛和重启攻防怎么一起看',
    summary: '用一张观赛清单解释房车椭圆赛的节奏和争议点。',
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?auto=format&fit=crop&q=80&w=400',
    time: '2天前',
    source: '北美赛车',
    category: '基础信息',
    tags: ['NASCAR', '基础信息']
  },
  {
    id: '9',
    title: 'FE 城市赛策略：能量管理与 Attack Mode 的窗口选择',
    summary: '适合新手理解电动方程式和传统开放轮赛事的区别。',
    image: 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?auto=format&fit=crop&q=80&w=400',
    time: '3天前',
    source: '电动方程式',
    category: '策略',
    tags: ['FE', 'tech', '基础信息']
  },
  {
    id: '10',
    title: 'WRC 赛段课：领航笔记、路面变化和天气为什么比排位更重要',
    summary: '把拉力赛最难懂的赛段累计用时拆成可视化资料卡。',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=400',
    time: '3天前',
    source: '拉力频道',
    category: '基础信息',
    tags: ['WRC', '基础信息']
  }
];

export const MOCK_STANDINGS: DriverStanding[] = [
  { position: 1, driver: 'M. Verstappen', team: 'Red Bull Racing', points: 303, trend: 'steady' },
  { position: 2, driver: 'L. Norris', team: 'McLaren', points: 241, trend: 'up' },
  { position: 3, driver: 'C. Leclerc', team: 'Ferrari', points: 217, trend: 'up' },
  { position: 4, driver: 'O. Piastri', team: 'McLaren', points: 197, trend: 'up' },
];

export const MOCK_SERIES_STANDINGS: SeriesStandings[] = [
  {
    seriesId: 'f1',
    drivers: MOCK_STANDINGS,
    teams: [
      { position: 1, team: 'Red Bull Racing', points: 408 },
      { position: 2, team: 'McLaren', points: 389 },
      { position: 3, team: 'Ferrari', points: 352 },
    ],
  },
  {
    seriesId: 'wec',
    drivers: [
      { position: 1, driver: 'Kobayashi / de Vries / Conway', team: 'Toyota Gazoo Racing', points: 142, trend: 'steady' },
      { position: 2, driver: 'Pier Guidi / Calado / Giovinazzi', team: 'Ferrari AF Corse', points: 135, trend: 'up' },
      { position: 3, driver: 'Estre / Lotterer / Vanthoor', team: 'Porsche Penske', points: 129, trend: 'steady' },
    ],
    teams: [
      { position: 1, team: 'Toyota Gazoo Racing', points: 188 },
      { position: 2, team: 'Ferrari AF Corse', points: 176 },
      { position: 3, team: 'Porsche Penske', points: 164 },
    ],
  },
  {
    seriesId: 'motogp',
    drivers: [
      { position: 1, driver: 'F. Bagnaia', team: 'Ducati Lenovo', points: 298, trend: 'steady' },
      { position: 2, driver: 'J. Martin', team: 'Pramac Racing', points: 286, trend: 'up' },
      { position: 3, driver: 'M. Marquez', team: 'Gresini Racing', points: 238, trend: 'up' },
    ],
    teams: [
      { position: 1, team: 'Ducati Lenovo', points: 412 },
      { position: 2, team: 'Pramac Racing', points: 388 },
      { position: 3, team: 'Aprilia Racing', points: 291 },
    ],
  },
  {
    seriesId: 'indycar',
    drivers: [
      { position: 1, driver: 'A. Palou', team: 'Chip Ganassi Racing', points: 462, trend: 'steady' },
      { position: 2, driver: 'P. O’Ward', team: 'Arrow McLaren', points: 421, trend: 'up' },
      { position: 3, driver: 'J. Newgarden', team: 'Team Penske', points: 402, trend: 'down' },
    ],
    teams: [
      { position: 1, team: 'Chip Ganassi Racing', points: 612 },
      { position: 2, team: 'Team Penske', points: 587 },
      { position: 3, team: 'Arrow McLaren', points: 544 },
    ],
  },
  {
    seriesId: 'nascar',
    drivers: [
      { position: 1, driver: 'K. Larson', team: 'Hendrick Motorsports', points: 756, trend: 'steady' },
      { position: 2, driver: 'D. Hamlin', team: 'Joe Gibbs Racing', points: 741, trend: 'up' },
      { position: 3, driver: 'R. Blaney', team: 'Team Penske', points: 716, trend: 'steady' },
    ],
    teams: [
      { position: 1, team: 'Hendrick Motorsports', points: 902 },
      { position: 2, team: 'Joe Gibbs Racing', points: 884 },
      { position: 3, team: 'Team Penske', points: 851 },
    ],
  },
  {
    seriesId: 'fe',
    drivers: [
      { position: 1, driver: 'P. Wehrlein', team: 'Porsche', points: 198, trend: 'steady' },
      { position: 2, driver: 'M. Evans', team: 'Jaguar TCS Racing', points: 181, trend: 'up' },
      { position: 3, driver: 'N. Cassidy', team: 'Jaguar TCS Racing', points: 176, trend: 'down' },
    ],
    teams: [
      { position: 1, team: 'Jaguar TCS Racing', points: 336 },
      { position: 2, team: 'TAG Heuer Porsche', points: 319 },
      { position: 3, team: 'DS Penske', points: 241 },
    ],
  },
  {
    seriesId: 'imsa',
    drivers: [
      { position: 1, driver: 'Nasr / Cameron', team: 'Porsche Penske', points: 2451, trend: 'steady' },
      { position: 2, driver: 'Taylor / Albuquerque', team: 'Wayne Taylor Racing', points: 2394, trend: 'up' },
      { position: 3, driver: 'Derani / Aitken', team: 'Action Express', points: 2348, trend: 'down' },
    ],
    teams: [
      { position: 1, team: 'Porsche Penske', points: 2451 },
      { position: 2, team: 'Wayne Taylor Racing', points: 2394 },
      { position: 3, team: 'Action Express Racing', points: 2348 },
    ],
  },
  {
    seriesId: 'wrc',
    drivers: [
      { position: 1, driver: 'K. Rovanpera', team: 'Toyota Gazoo Racing', points: 172, trend: 'steady' },
      { position: 2, driver: 'T. Neuville', team: 'Hyundai Motorsport', points: 158, trend: 'up' },
      { position: 3, driver: 'O. Tanak', team: 'Hyundai Motorsport', points: 146, trend: 'steady' },
    ],
    teams: [
      { position: 1, team: 'Toyota Gazoo Racing', points: 314 },
      { position: 2, team: 'Hyundai Motorsport', points: 302 },
      { position: 3, team: 'M-Sport Ford', points: 188 },
    ],
  },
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
    id: 'motogp-misano',
    seriesId: 'motogp',
    name: '圣马力诺大奖赛',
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
      { id: 'practice', name: 'Practice', time: '周六 02:00', status: 'UPCOMING' },
      { id: 'qual', name: 'Qualifying', time: '周六 06:30', status: 'UPCOMING' },
      { id: 'race', name: 'Race', time: '周一 03:00', status: 'UPCOMING' }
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
      { id: 'practice', name: 'Practice', time: '周六 04:30', status: 'UPCOMING' },
      { id: 'qual', name: 'Qualifying', time: '周六 05:40', status: 'UPCOMING' },
      { id: 'race', name: 'Night Race', time: '周日 07:30', status: 'UPCOMING' }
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
      { id: 'qual', name: 'Qualifying', time: '周五 04:20', status: 'UPCOMING' },
      { id: 'race', name: '10 小时正赛', time: '周六 23:10', status: 'UPCOMING' }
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
      { id: 'shakedown', name: 'Shakedown', time: '周四 16:00', status: 'FINISHED', result: 'P1 Rovanpera' },
      { id: 'power', name: 'Power Stage', time: '周日 18:00', status: 'FINISHED', result: 'P1 Neuville' }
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
