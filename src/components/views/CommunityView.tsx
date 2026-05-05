import React from 'react';
import { motion } from 'motion/react';
import { Users, MessageCircle, Filter, PlusSquare, Heart, Share2, ChevronRight } from 'lucide-react';

export default function CommunityView() {
  const trendingTags = ['赛后评分', '文章评论', '技术争论', 'WEC新手', 'NASCAR规则', '模拟调校', '外设晒单'];

  return (
    <div className="space-y-6 pb-20">
      {/* 官方置顶话题卡片 - 精简版模块 */}
      <div className="px-1">
         <div className="bg-white rounded-2xl p-4 flex items-center justify-between border border-slate-100 shadow-sm group active:scale-[0.98] transition-all cursor-pointer">
            <div className="flex items-center gap-3">
               <div className="w-11 h-11 rounded-xl bg-racing-red/5 flex flex-col items-center justify-center border border-racing-red/10">
                  <span className="text-sm font-black text-racing-red italic leading-none">8.8</span>
                  <span className="text-[7px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">Score</span>
               </div>
               <div>
                  <h3 className="text-xs font-bold text-slate-900">Global Consensus 大众口碑</h3>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">意大利站 · 1.4k 车迷正在评分</p>
               </div>
            </div>
            <button className="flex items-center gap-1.5 text-[9px] font-black text-racing-red uppercase tracking-widest px-4 py-2 bg-racing-red/5 rounded-xl border border-racing-red/10 group-hover:bg-racing-red group-hover:text-white transition-all">
               立即参与 <ChevronRight className="w-3 h-3" />
            </button>
         </div>
      </div>

      {/* 话题标签滚动 */}
      <div className="space-y-4">
         <div className="flex items-center justify-between px-1">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">热门话题 Trending</h3>
         </div>
         <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-6 pb-2">
            {trendingTags.map(tag => (
               <button key={tag} className="px-5 py-3 glass-morphism rounded-full text-[10px] font-bold whitespace-nowrap active:bg-racing-red active:text-white transition-all border border-slate-200/50 hover:border-slate-300 text-slate-700 shadow-sm">
                  #{tag}
               </button>
            ))}
         </div>
      </div>

      {/* 列表导航 */}
      <div className="flex items-center justify-between px-2 pt-2">
        <div className="flex gap-8">
            <button className="text-[11px] font-bold border-b-2 border-racing-red pb-3 text-slate-900">最火热</button>
            <button className="text-[11px] font-bold text-slate-400 pb-3">最新发布</button>
            <button className="text-[11px] font-bold text-slate-400 pb-3">我的关注</button>
        </div>
        <div className="p-2 glass-morphism rounded-xl border border-slate-200">
            <Filter className="w-4 h-4 text-slate-500" />
        </div>
      </div>

      {/* 帖子动态流 */}
      <div className="space-y-4">
        {[
          {
            author: '模拟赛车手_零点',
            title: 'Moza R12 和 R16 手感差异真的那么大吗？',
            content: '最近想升级基座，目前在犹豫是直接上 16Nm 还是 12 就够了，主要跑 ACC...',
            likes: 42,
            comments: 112,
            type: '求助',
            time: '2小时前'
          },
          {
            author: 'F1视角_Insight',
            title: '新闻中心那篇低阻尾翼分析里，有没有忽略轮胎温度窗口？',
            content: '我觉得蒙扎速度优势不能只看尾速，出弯牵引和胎温进入窗口也很关键，大家怎么看...',
            likes: 256,
            comments: 48,
            type: '文章评论',
            time: '5小时前'
          },
          {
            author: '耐力赛小队_Radio',
            title: 'WEC 新手入坑：Hypercar 和 GT3 同场时到底该看什么？',
            content: '推荐先看分组排名、交通处理和安全车后的进站窗口，不要只盯总成绩第一名...',
            likes: 118,
            comments: 64,
            type: '新手',
            time: '昨天'
          },
          {
            author: '北美赛车观察',
            title: 'NASCAR 的 Stage 积分是不是比 F1 更适合做社区讨论？',
            content: '每个阶段都有独立目标，重启和黄旗会让策略争议更密集，评分区可以拆成多个节点...',
            likes: 87,
            comments: 39,
            type: '规则讨论',
            time: '2天前'
          }
        ].map((post, idx) => (
          <div key={idx} className="glass-morphism rounded-[2rem] p-6 space-y-4 group cursor-pointer active:scale-[0.99] transition-all border border-white/80 shadow-premium">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 shadow-inner flex items-center justify-center overflow-hidden">
                       <Users className="w-4 h-4 text-slate-400" />
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-700 uppercase tracking-tight block leading-none">{post.author}</span>
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1 block leading-none">{post.time}</span>
                    </div>
                </div>
                <span className="px-2.5 py-1 bg-slate-900 rounded-lg text-[8px] text-white font-black uppercase tracking-widest">{post.type}</span>
            </div>
            <div className="space-y-2">
                <h4 className="font-display font-black text-lg leading-tight text-slate-900 group-active:text-racing-red transition-colors italic uppercase tracking-tighter">{post.title}</h4>
                <p className="text-[13px] text-slate-500 line-clamp-2 leading-relaxed font-medium">{post.content}</p>
            </div>
            <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-400">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-[11px] font-black mono-data">{post.comments}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                    <Heart className="w-4 h-4 group-hover:text-racing-red transition-colors" />
                    <span className="text-[11px] font-black mono-data">{post.likes}</span>
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-4">
                   <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 hover:bg-slate-100 transition-colors">
                     <Share2 className="w-3.5 h-3.5 text-slate-400" />
                   </div>
                </div>
            </div>
          </div>
        ))}
      </div>

      {/* 悬浮发帖按钮 */}
      <div className="fixed bottom-28 right-6 z-50">
          <button className="w-14 h-14 bg-racing-red text-white font-black rounded-2xl flex items-center justify-center shadow-xl shadow-racing-red/20 active:scale-95 transition-all border border-white/40">
              <PlusSquare className="w-6 h-6" />
          </button>
      </div>
    </div>
  );
}
