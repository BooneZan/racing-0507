import React from 'react';
import { RacingEntity } from '../types';

function getInitials(name: string) {
  return name
    .replace(/scuderia|oracle|racing|team|formula|lenovo|heuer|af corse|gazoo/gi, '')
    .trim()
    .split(/\s+/)
    .map(part => part[0])
    .join('')
    .slice(0, 3)
    .toUpperCase() || name.slice(0, 2).toUpperCase();
}

export default function EntityMark({ entity, size = 'md', flat = false }: { entity: RacingEntity; size?: 'sm' | 'md' | 'lg'; flat?: boolean }) {
  const sizeClass = size === 'sm' ? 'w-9 h-9 rounded-xl' : size === 'lg' ? 'w-20 h-20 rounded-[1.65rem]' : 'w-12 h-12 rounded-2xl';
  const textClass = size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-[11px]' : 'text-sm';
  const frameClass = flat ? 'border border-slate-200 shadow-none' : 'border-2 border-white shadow-md';

  if (entity.type === 'DRIVER') {
    return (
      <div className={`${sizeClass} overflow-hidden bg-slate-100 ${frameClass}`}>
        <img src={entity.image} alt="" className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} relative overflow-hidden ${frameClass} flex items-center justify-center`}
      style={{ backgroundColor: entity.color }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/20" />
      <div className="absolute -right-3 -top-3 w-10 h-10 rounded-full bg-white/20" />
      <span className={`relative z-10 font-display font-black italic text-white tracking-tighter ${textClass}`}>
        {getInitials(entity.name)}
      </span>
    </div>
  );
}
