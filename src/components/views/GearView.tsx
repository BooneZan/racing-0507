import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  CircleDollarSign,
  FileText,
  Gamepad2,
  Gauge,
  LayoutGrid,
  Shield,
  ShoppingBag,
  Star,
  Wrench,
  Zap
} from 'lucide-react';
import { MOCK_GEAR } from '../../constants';

type SimModuleId = 'category' | 'brand' | 'game' | 'review' | 'market' | 'guide';

const SIM_CAROUSEL = [
  {
    title: 'Fanatec DD+ Extreme:',
    highlight: '直驱基座新标杆？',
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=600',
    tag: 'Premium Review'
  },
  {
    title: 'iRacing 设置库更新:',
    highlight: 'GT3 调校包上线',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
    tag: 'Setup Lab'
  },
  {
    title: '新手第一套装备:',
    highlight: '从桌夹到座舱怎么选',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600',
    tag: 'Beginner Guide'
  }
];

const SIM_MODULES = [
  { id: 'category', label: '装备分类', title: '装备分类', subtitle: '按基座、盘体、踏板、座舱和外设快速筛选', icon: LayoutGrid, color: 'text-blue-500' },
  { id: 'brand', label: '品牌分类', title: '品牌分类', subtitle: '品牌生态、口碑、保值率和售后信息', icon: Shield, color: 'text-purple-500' },
  { id: 'game', label: '游戏分类', title: '游戏分类', subtitle: '按游戏规则、车辆类型和训练目标浏览', icon: Gamepad2, color: 'text-green-500' },
  { id: 'review', label: '设备评测', title: '设备评测', subtitle: '真实体验、参数对比和购买建议', icon: FileText, color: 'text-amber-500' },
  { id: 'market', label: '交易专区', title: '交易专区', subtitle: '二手装备、同城自提和价格参考', icon: ShoppingBag, color: 'text-rose-500' },
  { id: 'guide', label: '新手入门', title: '新手入门', subtitle: '从预算、平台到第一套设备的路径', icon: Zap, color: 'text-cyan-500' },
] as const;

const SIM_CATEGORIES = [
  { name: '直驱基座', desc: '按扭矩、响应、散热和生态筛选', meta: '5-25Nm' },
  { name: '方向盘盘体', desc: '方程式、GT、圆盘和按键盘', meta: 'Formula / GT' },
  { name: '踏板系统', desc: '霍尔、称重、液压与离合结构', meta: 'Load Cell' },
  { name: '座舱支架', desc: '折叠支架、型材座舱和显示器架', meta: 'Rig' },
  { name: '挡杆手刹', desc: 'H 挡、序列挡、拉力手刹', meta: 'Rally' },
  { name: '仪表外设', desc: '转速灯、按钮盒和数据屏', meta: 'Dash' },
];

const SIM_BRANDS = [
  { name: 'Simagic', focus: '高端直驱与生态', score: '9.2' },
  { name: 'Moza', focus: '中端性价比生态', score: '8.9' },
  { name: 'Fanatec', focus: '主机兼容与赛事生态', score: '8.7' },
  { name: 'Asetek', focus: '液压踏板与高扭矩基座', score: '9.1' },
  { name: 'Logitech', focus: '入门套装与主机用户', score: '8.2' },
];

const SIM_GAMES = [
  { name: 'iRacing', tag: 'Online', desc: '排位、Rating、长距离赛事和官方赛季' },
  { name: 'ACC', tag: 'GT3', desc: 'GT3/GT4 拟真，适合调校与耐力赛' },
  { name: 'Le Mans Ultimate', tag: 'WEC', desc: '原型车、Hypercar 与耐力规则' },
  { name: 'EA WRC', tag: 'Rally', desc: '拉力路书、手刹和序列挡训练' },
];

const SIM_REVIEWS = [
  { title: 'MOZA R5 对比 Fanatec CSL DD', readers: '12.4k', verdict: '入门直驱首选对决', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300' },
  { title: '2024 模拟踏板选购指南', readers: '8.5k', verdict: '称重踏板优先级最高', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=300' },
  { title: '高扭矩基座是否值得一步到位', readers: '6.1k', verdict: '先看座舱刚性', img: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=300' },
];

const SIM_MARKET = [
  { title: 'Simagic Alpha Mini 套装', price: '¥4280', condition: '95新', city: '上海' },
  { title: 'GT Omega ART 座舱', price: '¥980', condition: '自提', city: '杭州' },
  { title: 'Fanatec V3 踏板', price: '¥1680', condition: '已改弹簧', city: '深圳' },
];

const SIM_GUIDES = [
  '先确定平台：PC 优先开放生态，主机要看兼容认证。',
  '预算优先给踏板和座舱稳定性，再升级高扭矩基座。',
  '新手从 5-9Nm 直驱开始更容易练出稳定手感。',
  '游戏内 FFB 不要拉满，先避免削波再微调路感。'
];

export default function GearView() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeModule, setActiveModule] = useState<SimModuleId | null>(null);
  const [selectedBrand, setSelectedBrand] = useState(SIM_BRANDS[0].name);
  const [selectedGearId, setSelectedGearId] = useState(MOCK_GEAR[0]?.id || '');
  const currentHero = SIM_CAROUSEL[currentSlide];
  const selectedGear = MOCK_GEAR.find(gear => gear.id === selectedGearId) || MOCK_GEAR[0];
  const activeModuleMeta = SIM_MODULES.find(module => module.id === activeModule);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SIM_CAROUSEL.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const renderModulePage = () => {
    if (activeModule === 'category') {
      return (
        <div className="grid grid-cols-2 gap-3">
          {SIM_CATEGORIES.map(item => (
            <button key={item.name} className="text-left p-4 rounded-2xl bg-white border border-slate-100 shadow-sm active:scale-[0.98] transition-all">
              <div className="flex items-center justify-between mb-3">
                <Gauge className="w-4 h-4 text-racing-blue" />
                <span className="text-[9px] font-black text-slate-400 uppercase">{item.meta}</span>
              </div>
              <h4 className="text-[13px] font-black text-slate-900">{item.name}</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed mt-1">{item.desc}</p>
            </button>
          ))}
        </div>
      );
    }

    if (activeModule === 'brand') {
      return (
        <div className="space-y-4">
          {SIM_BRANDS.map(brand => (
            <button
              key={brand.name}
              onClick={() => setSelectedBrand(brand.name)}
              className={`w-full p-5 rounded-[1.5rem] border flex items-center justify-between text-left transition-all ${selectedBrand === brand.name ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 shadow-sm'}`}
            >
              <div>
                <p className="text-[14px] font-black italic uppercase">{brand.name}</p>
                <p className={`text-[10px] font-bold mt-1 ${selectedBrand === brand.name ? 'text-white/60' : 'text-slate-400'}`}>{brand.focus}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${selectedBrand === brand.name ? 'bg-white/10 border-white/10' : 'bg-racing-blue/5 border-racing-blue/10'}`}>
                <span className={`text-sm font-black mono-data ${selectedBrand === brand.name ? 'text-white' : 'text-racing-blue'}`}>{brand.score}</span>
              </div>
            </button>
          ))}
        </div>
      );
    }

    if (activeModule === 'game') {
      return (
        <div className="space-y-3">
          {SIM_GAMES.map(game => (
            <button key={game.name} className="w-full p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between text-left active:scale-[0.99] transition-all">
              <div>
                <h4 className="text-[13px] font-black text-slate-900 italic">{game.name}</h4>
                <p className="text-[10px] text-slate-400 mt-1">{game.desc}</p>
              </div>
              <span className="px-2 py-1 rounded-lg bg-green-50 text-green-600 text-[8px] font-black uppercase">{game.tag}</span>
            </button>
          ))}
        </div>
      );
    }

    if (activeModule === 'review') {
      return (
        <div className="space-y-4">
          {SIM_REVIEWS.map(item => (
            <button key={item.title} className="w-full glass-morphism rounded-[1.5rem] overflow-hidden border border-white/80 flex shadow-premium group active:scale-[0.98] transition-all text-left">
              <div className="w-28 h-28 overflow-hidden relative flex-none">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
              </div>
              <div className="p-4 bg-white/60 backdrop-blur-sm flex-1">
                <h4 className="text-[12px] font-black leading-snug text-slate-900 uppercase italic tracking-tighter line-clamp-2">{item.title}</h4>
                <p className="text-[9px] text-slate-400 font-bold mt-2">{item.verdict}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{item.readers} Views</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-racing-blue" />
                </div>
              </div>
            </button>
          ))}
        </div>
      );
    }

    if (activeModule === 'market') {
      return (
        <div className="space-y-3">
          {SIM_MARKET.map(item => (
            <button key={item.title} className="w-full p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between text-left active:scale-[0.99] transition-all">
              <div>
                <h4 className="text-[13px] font-black text-slate-900">{item.title}</h4>
                <p className="text-[10px] text-slate-400 mt-1">{item.condition} · {item.city}</p>
              </div>
              <div className="flex items-center gap-2 text-racing-red">
                <CircleDollarSign className="w-4 h-4" />
                <span className="text-[13px] font-black mono-data">{item.price}</span>
              </div>
            </button>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {SIM_GUIDES.map((guide, index) => (
          <div key={guide} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex gap-4">
            <div className="w-8 h-8 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center text-[10px] font-black flex-none">
              {String(index + 1).padStart(2, '0')}
            </div>
            <p className="text-[12px] font-bold text-slate-700 leading-relaxed">{guide}</p>
          </div>
        ))}
      </div>
    );
  };

  if (activeModule && activeModuleMeta) {
    const Icon = activeModuleMeta.icon;

    return (
      <motion.div
        key="sim-module-page"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        className="space-y-6 pb-10"
      >
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveModule(null)}
            aria-label="返回模拟首页"
            className="w-11 h-11 rounded-2xl bg-white border border-slate-100 shadow-premium flex items-center justify-center active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-slate-500" />
          </button>
          <div className="flex-1">
            <p className="text-[9px] font-black text-racing-blue uppercase tracking-[0.25em]">Simulation</p>
            <h2 className="text-2xl font-black italic text-slate-900 leading-none mt-1">{activeModuleMeta.title}</h2>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-white border border-slate-100 shadow-premium flex items-center justify-center">
            <Icon className={`w-5 h-5 ${activeModuleMeta.color}`} />
          </div>
        </div>

        <div className="glass-morphism rounded-[2rem] p-5 border border-white/80">
          <p className="text-[12px] font-bold text-slate-500 leading-relaxed">{activeModuleMeta.subtitle}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            {renderModulePage()}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="relative h-60 rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/80">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img src={currentHero.image} className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-[2s]" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-[10px] font-black uppercase bg-racing-blue/90 backdrop-blur-md text-white px-3 py-1 rounded-full mb-3 inline-block shadow-lg border border-white/20 tracking-widest">{currentHero.tag}</span>
              <h3 className="text-2xl font-display font-black leading-tight text-white tracking-tighter uppercase italic drop-shadow-lg">{currentHero.title} <br /><span className="text-racing-blue">{currentHero.highlight}</span></h3>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-y-8 gap-x-4 px-2">
        {SIM_MODULES.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id)}
            className="flex flex-col items-center gap-3 group active:scale-[0.9] transition-all"
          >
            <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center shadow-premium group-hover:shadow-2xl transition-all group-hover:-translate-y-1">
              <item.icon className={`w-7 h-7 ${item.color} group-hover:scale-110 transition-transform`} />
            </div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none text-center">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">专业调校 Expert Setups</h3>
          <span className="text-[10px] font-bold text-racing-red uppercase tracking-widest">上传我的</span>
        </div>
        <div className="space-y-3">
          {[
            { game: 'iRacing', car: 'Dallara F3', track: 'Spa', author: 'VRS', type: 'Race Setup' },
            { game: 'ACC', car: 'Ferrari 296 GT3', track: 'Monza', author: 'CoachDave', type: 'Qualy Setup' }
          ].map((setup) => (
            <button key={`${setup.game}-${setup.car}`} className="w-full p-5 glass-morphism rounded-[1.5rem] border border-white/80 flex items-center justify-between group active:scale-[0.99] transition-all shadow-premium text-left">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-[1rem] bg-slate-100 flex items-center justify-center border border-slate-200 shadow-inner">
                  <Wrench className="w-6 h-6 text-slate-400 group-hover:text-racing-blue transition-colors" />
                </div>
                <div>
                  <p className="text-[13px] font-black text-slate-900 uppercase italic tracking-tight">{setup.car} @ {setup.track}</p>
                  <p className="text-[9px] text-slate-400 font-black uppercase tracking-wider mt-1">{setup.game} · {setup.author} · {setup.type}</p>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-racing-blue group-hover:text-white transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 pb-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">最新模拟资讯 Sim News</h3>
        </div>

        {MOCK_GEAR.map(gear => (
          <button
            key={gear.id}
            onClick={() => setSelectedGearId(gear.id)}
            className={`w-full glass-morphism rounded-[2rem] p-4 flex gap-5 group border shadow-premium active:scale-[0.98] transition-all text-left ${selectedGearId === gear.id ? 'border-racing-blue/30' : 'border-white/80'}`}
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white flex-none relative border border-slate-100 shadow-inner">
              <img src={gear.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" />
              <div className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 bg-slate-900/80 backdrop-blur-md rounded-md">
                <Star className="w-2.5 h-2.5 fill-yellow-500 text-yellow-500" />
                <span className="text-[9px] font-black text-white">{gear.rating}</span>
              </div>
            </div>
            <div className="flex-1 py-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{gear.brand}</span>
                <h4 className="text-[14px] font-display font-black mt-1 text-slate-900 line-clamp-1 uppercase italic tracking-tight">{gear.name}</h4>
                <p className="text-[9px] text-slate-400 mt-2 font-bold uppercase tracking-widest leading-loose">
                  {Object.entries(gear.specs).map(([k, v], idx) => (
                    <span key={idx} className="after:content-['|'] after:mx-1 last:after:content-['']">{k}: <span className="text-slate-600">{v}</span></span>
                  ))}
                </p>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-50">
                <span className="text-[13px] font-black text-slate-900 mono-data">{gear.price}</span>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </button>
        ))}

        {selectedGear && (
          <div className="p-5 rounded-[2rem] bg-slate-900 text-white shadow-2xl">
            <p className="text-[9px] font-black text-racing-blue uppercase tracking-[0.25em]">Selected Gear</p>
            <h4 className="text-lg font-black italic mt-1">{selectedGear.name}</h4>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {Object.entries(selectedGear.specs).map(([k, v]) => (
                <div key={k} className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[8px] text-white/40 font-black uppercase tracking-widest">{k}</p>
                  <p className="text-[11px] font-bold mt-1">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
