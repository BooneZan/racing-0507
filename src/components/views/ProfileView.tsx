import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Check, Gamepad2, Gauge, Pencil, Plus, Save, Shield, Trophy, User, Wrench } from 'lucide-react';
import { useApp } from '../../AppContext';

export default function ProfileView() {
  const { userProfile, setUserProfile } = useApp();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(userProfile);
  const [newGear, setNewGear] = useState('');

  const saveProfile = () => {
    setUserProfile(draft);
    setEditing(false);
  };

  const addGear = () => {
    const value = newGear.trim();
    if (!value) return;
    setDraft({ ...draft, rig: [...draft.rig, value] });
    setNewGear('');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="glass-morphism rounded-[2.25rem] p-6 border border-white/80 shadow-premium overflow-hidden relative">
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-racing-red/5 blur-2xl" />
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="relative">
              <div className="w-20 h-20 rounded-[1.75rem] overflow-hidden border-2 border-white shadow-xl bg-slate-100">
                <img src={draft.avatar} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -right-1 -bottom-1 w-8 h-8 rounded-xl bg-slate-900 text-white border-2 border-white flex items-center justify-center shadow-lg">
                <Camera className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black text-racing-blue uppercase tracking-[0.25em]">{draft.level}</p>
              {editing ? (
                <input
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className="mt-2 w-full bg-white rounded-xl border border-slate-100 px-3 py-2 text-lg font-black italic text-slate-900 outline-none"
                />
              ) : (
                <h2 className="mt-2 text-2xl font-display font-black italic text-slate-900 truncate">{userProfile.name}</h2>
              )}
              <p className="mt-1 text-[11px] font-bold text-slate-400">{draft.handle}</p>
            </div>
          </div>
          <button
            onClick={() => editing ? saveProfile() : setEditing(true)}
            className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xl active:scale-95 transition-all"
          >
            {editing ? <Save className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
          </button>
        </div>

        <div className="relative z-10 mt-5">
          {editing ? (
            <textarea
              value={draft.bio}
              onChange={(event) => setDraft({ ...draft, bio: event.target.value })}
              className="w-full min-h-20 bg-white rounded-2xl border border-slate-100 px-4 py-3 text-[12px] font-bold text-slate-600 outline-none resize-none"
            />
          ) : (
            <p className="text-[12px] font-bold text-slate-500 leading-relaxed">{userProfile.bio}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <ProfileStat icon={Trophy} label="车队" value={draft.team} />
        <ProfileStat icon={Gauge} label="最好成绩" value={draft.bestLap} />
        <ProfileStat icon={Shield} label="收藏" value={`${draft.collections.length} 项`} />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">个人车库 Rig</h3>
          <span className="text-[10px] font-bold text-slate-400">展示你的模拟器配置</span>
        </div>
        <div className="space-y-3">
          {draft.rig.map((item, index) => (
            <motion.div key={`${item}-${index}`} layout className="glass-morphism rounded-[1.5rem] p-4 border border-white/80 shadow-premium flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-racing-blue/5 border border-racing-blue/10 flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-racing-blue" />
                </div>
                <span className="text-[12px] font-black text-slate-900 truncate">{item}</span>
              </div>
              <Check className="w-4 h-4 text-green-500" />
            </motion.div>
          ))}
          {editing && (
            <div className="glass-morphism rounded-[1.5rem] p-3 border border-white/80 shadow-premium flex items-center gap-2">
              <input
                value={newGear}
                onChange={(event) => setNewGear(event.target.value)}
                placeholder="添加设备，例如 Simagic Alpha Mini"
                className="flex-1 bg-transparent px-2 text-[12px] font-bold text-slate-700 outline-none placeholder:text-slate-300"
              />
              <button onClick={addGear} className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center active:scale-95">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <InfoPanel icon={Gamepad2} title="常玩游戏" items={draft.favoriteGames} />
        <InfoPanel icon={User} title="身份资料" items={[draft.handle, draft.level, draft.team]} />
      </section>
    </div>
  );
}

function ProfileStat({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="glass-morphism rounded-2xl p-3 border border-white/80 shadow-premium min-h-24">
      <Icon className="w-4 h-4 text-racing-red" />
      <p className="mt-3 text-[8px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="mt-1 text-[10px] font-black text-slate-900 line-clamp-2">{value}</p>
    </div>
  );
}

function InfoPanel({ icon: Icon, title, items }: { icon: React.ElementType; title: string; items: string[] }) {
  return (
    <div className="glass-morphism rounded-[1.75rem] p-4 border border-white/80 shadow-premium">
      <Icon className="w-5 h-5 text-racing-blue" />
      <h4 className="mt-4 text-[13px] font-black text-slate-900">{title}</h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map(item => (
          <span key={item} className="px-2.5 py-1 rounded-full bg-white border border-slate-100 text-[9px] font-bold text-slate-500">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
