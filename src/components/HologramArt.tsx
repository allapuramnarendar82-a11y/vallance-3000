'use client';

import React from 'react';

export function HologramArt({ category }: { category: string }) {
  const palette: Record<string, { c1: string; c2: string; label: string }> = {
    'Roadside Bandi': { c1: '#F59E0B', c2: '#EF4444', label: 'STREET HEAT' },
    'Street Sweets': { c1: '#FBBF24', c2: '#F97316', label: 'GOLD SWEET' },
    'Veg & Fruits': { c1: '#10B981', c2: '#06B6D4', label: 'BIO HARVEST' },
    'Chicken & Meat': { c1: '#F43F5E', c2: '#FB923C', label: 'CRYO FRESH' },
    'Biryani & Food': { c1: '#EA580C', c2: '#FACC15', label: 'ROYAL DUM' },
    'Mobiles & Tech': { c1: '#06B6D4', c2: '#8B5CF6', label: 'QUANTUM TECH' },
    'Fashion & Shoes': { c1: '#A855F7', c2: '#EC4899', label: 'AERO WEAR' },
  };

  const p = palette[category] || { c1: '#22D3EE', c2: '#10B981', label: 'PRIME HUB' };
  const gradId = `holo-${category.replace(/[^a-zA-Z]/g, '')}`;

    return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-gradient-to-b from-white/10 to-black/80 shadow-[0_0_35px_rgba(6,182,212,0.25)] overflow-hidden">
      <svg viewBox="0 0 100 100" className="h-20 w-20">
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="40%" stopColor={p.c1} stopOpacity="0.9" />
            <stop offset="100%" stopColor={p.c2} stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="52" rx="42" ry="14" fill="none" stroke={p.c1} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
        <polygon points="50,14 80,34 80,68 50,86 20,68 20,34" fill={`url(#${gradId})`} opacity="0.92" />
        <polygon points="50,14 80,34 50,50 20,34" fill="#FFFFFF" opacity="0.35" />
        <circle cx="50" cy="50" r="10" fill="#03050C" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="4" fill={p.c1} />
      </svg>
      <span className="absolute bottom-1.5 rounded-full bg-black/85 border border-white/15 px-2 py-0.5 text-[7px] font-black tracking-widest text-cyan-200">
        {p.label}
      </span>
    </div>
  );
}


