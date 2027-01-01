'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, ShieldCheck, Star, Smartphone, X, ShoppingBag } from 'lucide-react';
import { CatalogProduct } from '@/data/vallanceCatalog';
import { HologramArt } from '@/components/HologramArt';
import { sensory } from '@/lib/sensoryEngine';
import { useTiltDrop } from '@/lib/useTiltDrop';

interface Props {
  item: CatalogProduct;
  added: boolean;
  lightMode: boolean;
  onToggle: (item: CatalogProduct) => void;
}

export function QuantumProductCard({ item, added, lightMode, onToggle }: Props) {
  const [inspect, setInspect] = useState(false);

  const triggerAdd = () => {
    sensory.playCrystalAdd();
    onToggle(item);
    setInspect(false);
  };

  useTiltDrop(inspect && !added, triggerAdd);

  return (
    <>
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.22}
        onDragEnd={(_, info) => { if (info.offset.x > 70 && !added) triggerAdd(); }}
        whileHover={{ scale: 1.015 }}
        className={`relative overflow-hidden rounded-[2rem] border p-4 backdrop-blur-3xl cursor-grab active:cursor-grabbing ${
          lightMode
            ? 'border-slate-300/80 bg-white/95 shadow-[0_15px_40px_rgba(15,23,42,0.08)]'
            : 'border-cyan-400/20 bg-gradient-to-br from-white/[0.07] via-[#070A17]/95 to-[#03040A] shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
        }`}
      >

               <div onClick={() => setInspect(true)} className="flex items-center gap-4">
          <HologramArt category={item.catLabel} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-[10px]">
              <span className="inline-flex items-center gap-1 font-extrabold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" /> TrueSeal
              </span>
              <span className="inline-flex items-center gap-0.5 font-bold text-amber-400">
                <Star className="h-3 w-3 fill-amber-400" /> {item.trustScore}%
              </span>
              <span className="font-bold text-cyan-400">⚡ {item.eta}</span>
            </div>
            <h3 className={`mt-1 text-base font-black leading-snug ${lightMode ? 'text-slate-900' : 'text-white'}`}>{item.te}</h3>
            <p className={`text-xs truncate ${lightMode ? 'text-slate-500' : 'text-slate-400'}`}>{item.en}</p>
            <p className="mt-0.5 text-[10px] font-semibold text-violet-400 truncate">{item.hubName} • {item.distanceKm} km</p>
          </div>
        </div>

        <div className={`mt-4 pt-3 border-t flex items-center justify-between ${lightMode ? 'border-slate-200' : 'border-white/10'}`}>
          <div className="flex items-baseline gap-2">
            <span className={`text-xl font-black ${lightMode ? 'text-slate-950' : 'text-white'}`}>₹{item.mrp.toLocaleString()}</span>
            {item.offlinePrice && <span className="text-xs text-slate-500 line-through">₹{item.offlinePrice.toLocaleString()}</span>}
          </div>
          <button
            onClick={triggerAdd}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-5 py-2.5 text-xs font-black tracking-wide transition ${
              added
                ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                : 'bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 text-slate-950 shadow-[0_0_25px_rgba(6,182,212,0.4)]'
            }`}
          >
            {added ? <><Check className="h-4 w-4" /> In 3D Bag</> : <><Plus className="h-4 w-4" /> Slide / Add</>}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {inspect && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-2xl">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.6, y: 220, opacity: 0 }} className="w-full max-w-sm rounded-[2.2rem] border border-cyan-400/50 bg-[#070A17] p-6 text-center space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black tracking-[0.25em] text-cyan-300">3D HOLOGRAM STAGE</span>
                <button onClick={() => setInspect(false)} className="rounded-full bg-white/10 p-1.5"><X className="h-4 w-4" /></button>
              </div>
              <div className="flex justify-center py-2"><HologramArt category={item.catLabel} /></div>
              <h4 className="text-lg font-black text-white">{item.te}</h4>
              <p className="text-xs text-slate-400">{item.en} • ₹{item.mrp.toLocaleString()}</p>
              <div className="rounded-2xl border border-violet-400/30 bg-violet-500/10 p-3 text-[11px] text-violet-200 flex items-center justify-center gap-2">
                <Smartphone className="h-4 w-4 text-cyan-300 animate-bounce" />
                <span>Tilt mobile down/right to drop into 3D Bag!</span>
              </div>
              <button onClick={triggerAdd} className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-400 py-3.5 text-xs font-black text-slate-950">
                <ShoppingBag className="h-4 w-4" /> Drop Into 3D Bag
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

