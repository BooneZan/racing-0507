import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, ChevronRight, Star, Filter, ArrowUpRight, Cpu, Plus, Settings, Sparkles, CheckCircle2, ShoppingBag, LayoutGrid, Gamepad2, FileText, Users, Zap, Search } from 'lucide-react';
import { MOCK_GEAR, MOCK_CAROUSEL, MOCK_NEWS } from '../../constants';

export default function GearView() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % MOCK_CAROUSEL.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* 顶部模拟器头条 (轮播) */}
      <div className="relative h-60 rounded-[2.5rem] overflow-hidden group shadow-2xl border border-white/80">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img src={MOCK_CAROUSEL[1].image} className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-105 transition-transform duration-[2s]" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-[10px] font-black uppercase bg-racing-blue/90 backdrop-blur-md text-white px-3 py-1 rounded-full mb-3 inline-block shadow-lg border border-white/20 tracking-widest">Premium Review</span>
              <h3 className="text-2xl font-display font-black leading-tight text-white tracking-tighter uppercase italic drop-shadow-lg">Fanatec DD+ Extreme: <br/><span className="text-racing-blue">The New Benchmark?</span></h3>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 模拟器工具导航 */}
      <div className="grid grid-cols-3 gap-y-8 gap-x-4 px-2">
        {[
          { label: '装备分类', icon: LayoutGrid, color: 'text-blue-500' },
          { label: '品牌库', icon: Shield, color: 'text-purple-500' },
          { label: '游戏专题', icon: Gamepad2, color: 'text-green-500' },
          { label: '深度评测', icon: FileText, color: 'text-amber-500' },
          { label: '二手交易', icon: ShoppingBag, color: 'text-rose-500' },
          { label: '新手入门', icon: Zap, color: 'text-cyan-500' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-3 group cursor-pointer active:scale-[0.9] transition-all">
            <div className="w-16 h-16 rounded-[1.5rem] bg-white border border-slate-100 flex items-center justify-center shadow-premium group-hover:shadow-2xl transition-all group-hover:-translate-y-1">
               <item.icon className={`w-7 h-7 ${item.color} group-hover:scale-110 transition-transform`} />
            </div>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none text-center">{item.label}</span>
          </div>
        ))}
      </div>

      {/* 设备评测专区 */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-1">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">深度评测 Technical Reviews</h3>
            <span className="text-[10px] font-bold text-racing-blue uppercase tracking-widest border-b border-racing-blue/30 pb-0.5">查看全部 Explore All</span>
         </div>
         <div className="grid grid-cols-2 gap-4">
            {[
              { id: 1, title: 'MOZA R5 对标 FANATEC CSL DD', readers: '12.4k', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=300' },
              { id: 2, title: '2024 模拟踏板选购指南', readers: '8.5k', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=300' }
            ].map(item => (
              <div key={item.id} className="glass-morphism rounded-[1.5rem] overflow-hidden border border-white/80 flex flex-col shadow-premium group active:scale-[0.98] transition-all">
                <div className="h-28 overflow-hidden relative">
                    <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                    <div className="absolute inset-0 bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-4 bg-white/60 backdrop-blur-sm flex-1 flex flex-col justify-between">
                    <h4 className="text-[11px] font-black leading-snug text-slate-900 uppercase italic tracking-tighter line-clamp-2">{item.title}</h4>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{item.readers} Views</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-racing-blue" />
                    </div>
                </div>
              </div>
            ))}
         </div>
      </div>

      {/* 品牌墙 (Brand Wall) */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-1">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">主流品牌导航 Brands</h3>
         </div>
         <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-4 px-4">
            {['Simagic', 'Moza', 'Fanatec', 'Thrustmaster', 'Logitech', 'Asetek'].map(brand => (
               <div key={brand} className="w-20 h-20 flex-none rounded-2xl glass-morphism border border-black/5 flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-black/5 transition-all shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-black/5 group-hover:bg-racing-blue/10 transition-colors" />
                  <span className="text-[9px] font-bold text-slate-500 group-hover:text-racing-blue transition-colors font-display italic">{brand.toUpperCase()}</span>
               </div>
            ))}
         </div>
      </div>

      {/* 调校 & 配置指南 */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-1">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">专业调校 Expert Setups</h3>
            <span className="text-[10px] font-bold text-racing-red uppercase tracking-widest">上传我的</span>
         </div>
         <div className="space-y-3">
            {[
              { game: 'iRacing', car: 'Dallara F3', track: 'Spa', author: 'VRS', type: 'Race Setup' },
              { game: 'ACC', car: 'Ferrari 296 GT3', track: 'Monza', author: 'CoachDave', type: 'Qualy Setup' }
            ].map((setup, i) => (
              <div key={i} className="p-5 glass-morphism rounded-[1.5rem] border border-white/80 flex items-center justify-between group cursor-pointer active:scale-[0.99] transition-all shadow-premium">
                 <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-[1rem] bg-slate-100 flex items-center justify-center border border-slate-200 shadow-inner">
                       <FileText className="w-6 h-6 text-slate-400 group-hover:text-racing-blue transition-colors" />
                    </div>
                    <div>
                       <p className="text-[13px] font-black text-slate-900 uppercase italic tracking-tight">{setup.car} @ {setup.track}</p>
                       <p className="text-[9px] text-slate-400 font-black uppercase tracking-wider mt-1">{setup.game} · {setup.author} · {setup.type}</p>
                    </div>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-racing-blue group-hover:text-white transition-all">
                    <ArrowUpRight className="w-5 h-5" />
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* 热门单品动态 */}
      <div className="space-y-4 pb-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">最新装备资讯 Gear News</h3>
        </div>

        {MOCK_GEAR.map(gear => (
          <div key={gear.id} className="glass-morphism rounded-[2rem] p-4 flex gap-5 group cursor-pointer border border-white/80 shadow-premium active:scale-[0.98] transition-all">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white flex-none relative border border-slate-100 shadow-inner">
              <img src={gear.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" />
              <div className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 bg-slate-900/80 backdrop-blur-md rounded-md">
                <Star className="w-2.5 h-2.5 fill-yellow-500 text-yellow-500" />
                <span className="text-[9px] font-black text-white">{gear.rating}</span>
              </div>
            </div>
            <div className="flex-1 py-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-racing-blue uppercase tracking-widest">{gear.brand}</span>
                </div>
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
          </div>
        ))}
      </div>
    </div>
  );
}
