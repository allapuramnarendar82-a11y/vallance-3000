'use client';

import React from 'react';
import { Plus, Trash2, ShieldCheck, Star } from 'lucide-react';
import { CatalogProduct } from '@/data/vallanceCatalog';

interface Props {
  item: CatalogProduct;
  added: boolean;
  onToggle: (item: CatalogProduct) => void;
}

export function QuantumProductCard({ item, added, onToggle }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.08] via-[#0B0E20]/95 to-[#05060F] shadow-xl flex flex-col justify-between">
      <div>
        <div className="relative h-44 w-full overflow-hidden bg-slate-900">
          <img src={item.img} alt={item.en} className="h-full w-full object-cover" />
          <span className="absolute top-3 left-3 rounded-full bg-black/80 border border-cyan-400/50 px-2.5 py-1 text-[10px] font-black text-cyan-200">
            ⚡ {item.eta} • {item.distanceKm} km
          </span>
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/80 border border-amber-400/40 px-2.5 py-1 text-[10px] font-bold text-amber-300">
            <Star className="h-3 w-3 fill-amber-300" /> {item.trustScore}%
          </span>
        </div>
                <div className="p-4 pb-2">
          <p className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" /> TrueSeal • {item.hubName}
          </p>
          <h3 className="mt-1 text-sm font-extrabold text-white">{item.te}</h3>
          <p className="text-xs text-slate-300">{item.en}</p>
        </div>
      </div>

      <div className="p-4 pt-2 flex items-end justify-between border-t border-white/10 mt-2">
        <div>
          {item.offlinePrice && (
            <span className="text-[10px] text-slate-400 line-through block">Offline ₹{item.offlinePrice.toLocaleString()}</span>
          )}
          <span className="text-lg font-black text-cyan-200">₹{item.mrp.toLocaleString()}</span>
        </div>
        <button
          onClick={() => onToggle(item)}
          className={`inline-flex items-center gap-1 rounded-2xl px-4 py-2 text-xs font-black ${
            added ? 'border border-rose-400/50 bg-rose-500/20 text-rose-200' : 'bg-gradient-to-r from-cyan-400 to-violet-400 text-slate-950'
          }`}
        >
          {added ? <><Trash2 className="h-3.5 w-3.5" /> Remove</> : <><Plus className="h-3.5 w-3.5" /> Add</>}
        </button>
      </div>
    </div>
  );
}
