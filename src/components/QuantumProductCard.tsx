'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, ShieldCheck, Star, Smartphone, X, ShoppingBag, Sparkles } from 'lucide-react';
import { CatalogProduct } from '@/data/vallanceCatalog';

interface Props {
  item: CatalogProduct;
  added: boolean;
  lightMode: boolean;
  onToggle: (item: CatalogProduct) => void;
}

const CATEGORY_VISUALS: Record<string, { emoji: string; grad: string; ring: string }> = {
  'Roadside Bandi': { emoji: '🌶️', grad: 'from-amber-500/30 via-orange-600/20 to-rose-500/20', ring: 'border-amber-400/50' },
  'Street Sweets': { emoji: '🍯', grad: 'from-yellow-400/30 via-amber-500/20 to-orange-500/20', ring: 'border-yellow-400/50' },
  'Veg & Fruits': { emoji: '🍅', grad: 'from-emerald-400/30 via-lime-500/20 to-teal-500/20', ring: 'border-emerald-400/50' },
  'Chicken & Meat': { emoji: '🍗', grad: 'from-rose-500/30 via-red-600/20 to-amber-500/20', ring: 'border-rose-400/50' },
  'Biryani & Food': { emoji: '🍲', grad: 'from-orange-500/30 via-amber-600/20 to-red-500/20', ring: 'border-orange-400/50' },
  'Dairy & Eggs': { emoji: '🥛', grad: 'from-sky-400/30 via-cyan-500/20 to-indigo-500/20', ring: 'border-sky-400/50' },
  'Mobiles & Tech': { emoji: '📱', grad: 'from-cyan-400/30 via-blue-600/20 to-violet-600/20', ring: 'border-cyan-400/50' },
  'Fashion & Shoes': { emoji: '👟', grad: 'from-violet-500/30 via-fuchsia-500/20 to-pink-500/20', ring: 'border-violet-400/50' },
};

export function QuantumProductCard({ item, added, lightMode, onToggle }: Props) {
  const [inspect, setInspect] = useState(false);
  const vis = CATEGORY_VISUALS[item.catLabel] || { emoji: '✨', grad: 'from-teal-500/30 via-cyan-500/20 to-indigo-500/20', ring: 'border-teal-400/50' };

  return (
    <>
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.22}
        onDragEnd={(_, info) => { if (info.offset.x > 70 && !added) onToggle(item); }}
        whileTap={{ scale: 0.985 }}
        className={`relative overflow-hidden rounded-[2rem] border p-4 transition-all cursor-grab active:cursor-grabbing ${
          lightMode
            ? 'border-slate-200/90 bg-white/90 shadow-[0_12px_35px_rgba(15,23,42,0.07)]'
            : 'border-white/15 bg-gradient-to-br from-white/[0.08] via-[#0B0F1E]/95 to-[#060811] shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
        }`}
      >
        <div onClick={() => setInspect(true)} className="flex items-center gap-4">
          {/* 3D Volumetric Holographic Product Medallion (100% Crisp, Zero Broken Links) */}
          <div className={`relative flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border ${vis.ring} bg-gradient-to-br ${vis.grad} shadow-inner`}>
            <div className="absolute inset-1.5 rounded-2xl border border-white/20" />
            <span className="text-4xl drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]">{vis.emoji}</span>
            <span className="absolute -bottom-2 rounded-full bg-slate-950 border border-cyan-400/50 px-2 py-0.5 text-[9px] font-black text-cyan-300">
              ⚡ {item.eta}
            </span>
          </div>
                    <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" /> TrueSeal
              </span>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-400">
                <Star className="h-3 w-3 fill-amber-400" /> {item.trustScore}%
              </span>
              <span className="text-[10px] text-slate-400">• {item.distanceKm} km</span>
            </div>
            <h3 className={`mt-1 text-base font-black leading-snug ${lightMode ? 'text-slate-900' : 'text-white'}`}>
              {item.te}
            </h3>
            <p className={`text-xs truncate ${lightMode ? 'text-slate-500' : 'text-slate-400'}`}>{item.en}</p>
            <p className="mt-0.5 text-[10px] font-semibold text-cyan-400 truncate">{item.hubName}</p>
          </div>
        </div>

        <div className={`mt-4 pt-3 border-t flex items-center justify-between ${lightMode ? 'border-slate-100' : 'border-white/10'}`}>
          <div className="flex items-baseline gap-2">
            <span className={`text-xl font-black ${lightMode ? 'text-slate-950' : 'text-white'}`}>₹{item.mrp.toLocaleString()}</span>
            {item.offlinePrice && (
              <span className="text-xs text-slate-400 line-through">Store ₹{item.offlinePrice.toLocaleString()}</span>
            )}
          </div>

          <button
            onClick={() => onToggle(item)}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-5 py-2.5 text-xs font-black transition ${
              added
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                : 'bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.4)]'
            }`}
          >
            {added ? <><Check className="h-4 w-4" /> In 3D Bag</> : <><Plus className="h-4 w-4" /> Slide / Add</>}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {inspect && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-2xl">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.7, y: 200, opacity: 0 }} className="w-full max-w-sm rounded-[2.2rem] border border-cyan-400/50 bg-[#080B18] p-6 text-center space-y-4 shadow-2xl">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black tracking-widest text-cyan-300 flex items-center gap-1"><Sparkles className="h-3.5 w-3.5" /> 3D QUANTUM STAGE</span>
                <button onClick={() => setInspect(false)} className="rounded-full bg-white/10 p-1.5"><X className="h-4 w-4" /></button>
              </div>
              <div className={`mx-auto flex h-32 w-32 items-center justify-center rounded-[2rem] border ${vis.ring} bg-gradient-to-br ${vis.grad}`}>
                <span className="text-6xl">{vis.emoji}</span>
              </div>
              <div>
                <h4 className="text-lg font-black text-white">{item.te}</h4>
                <p className="text-xs text-slate-400">{item.en} • ₹{item.mrp.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-3 text-[11px] text-cyan-200 flex items-center justify-center gap-2">
                <Smartphone className="h-4 w-4 animate-bounce" />
                <span>Slide card right or tap below to drop into 3D Bag</span>
              </div>
              <button onClick={() => { onToggle(item); setInspect(false); }} className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 py-3.5 text-xs font-black text-slate-950">
                <ShoppingBag className="h-4 w-4" /> Drop Into 3D Quantum Bag
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
