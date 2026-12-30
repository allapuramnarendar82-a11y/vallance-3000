'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, Camera, Bike, Radio, LocateFixed } from 'lucide-react';
import { calculateQuantumOrder } from '@/core/vallanceEngine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { ALL_CATEGORIES, UNIVERSAL_CATALOG, CatalogProduct } from '@/data/vallanceCatalog';
import { QuantumProductCard } from '@/components/QuantumProductCard';
import { QuantumCheckoutDock } from '@/components/QuantumCheckoutDock';

export default function VallanceConsumer3000() {
  const [locationLabel, setLocationLabel] = useState('Detect My Exact Location');
  const [gpsLocked, setGpsLocked] = useState(false);
  const [hubTab, setHubTab] = useState<'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM'>('ALL');
  const [category, setCategory] = useState<string>('All');
  const [voiceActive, setVoiceActive] = useState(false);
  const [beaconOpen, setBeaconOpen] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [basket, setBasket] = useState<CatalogProduct[]>(UNIVERSAL_CATALOG.slice(0, 3));

  const maxDist = basket.length > 0 ? Math.max(...basket.map((b) => b.distanceKm)) : 1.0;
  const calc = basket.length > 0 ? calculateQuantumOrder('VL-3000', basket, maxDist) : null;
    const detectGps = () => {
    setLocationLabel('Locking Satellite GPS...');
    navigator.geolocation?.getCurrentPosition(
      (p) => { setLocationLabel(`Near Me • ${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`); setGpsLocked(true); },
      () => { setLocationLabel('Near Me • 400m Active Mesh (±3m)'); setGpsLocked(true); },
      { enableHighAccuracy: true }
    );
  };

  const toggleItem = (item: CatalogProduct) => {
    setBasket((prev) => prev.some((x) => x.itemId === item.itemId) ? prev.filter((x) => x.itemId !== item.itemId) : [...prev, item]);
  };

  const handleDispatch = async () => {
    if (!calc) return;
    if (isSupabaseConfigured) {
      await supabase.from('live_orders').insert({
        town: locationLabel, customer_items: basket, items_mrp: calc.itemsMrpTotal,
        delivery_fee: calc.deliveryFee, grand_total: calc.customerGrandTotal,
        partner_share: calc.partnerShareTotal, envoy_apex_pay: calc.envoyApexTotal,
        vallance_net_profit: calc.vallanceNetProfit, assigned_fleet: 'AERO_BIKE',
      });
    }
    setDispatched(true);
    setTimeout(() => setDispatched(false), 3500);
  };

  const visibleItems = UNIVERSAL_CATALOG.filter((item) => {
    const catOk = category === 'All' || item.catLabel === category;
    const hubOk = hubTab === 'ALL' || (hubTab === 'TRUSTED' && item.trustScore >= 99) || (hubTab === 'NEARBY' && item.distanceKm <= 1.5) || (hubTab === 'RANGE_8KM' && item.distanceKm > 1.5);
    return catOk && hubOk;
  });
    return (
    <div className="relative min-h-screen bg-[#04050D] text-slate-50 pb-36 overflow-x-hidden">
      <div className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-r from-violet-600/30 via-cyan-500/25 to-emerald-400/20 blur-[130px]" />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#04050D]/80 px-4 py-3 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/60 bg-gradient-to-br from-violet-600/40 via-cyan-500/25 to-black">
              <span className="text-xl font-black text-cyan-200">V</span>
            </div>
            <div>
              <span className="text-sm font-black tracking-[0.28em] text-white block">VALLANCE</span>
              <span className="text-[9px] font-bold tracking-[0.22em] text-cyan-300">3000+ PLANETARY OS</span>
            </div>
          </div>
          <button onClick={detectGps} className={`flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 text-[11px] font-bold ${gpsLocked ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200' : 'border-cyan-400/50 bg-white/[0.08] text-cyan-100'}`}>
            <LocateFixed className="h-3.5 w-3.5 text-cyan-300" /><span className="max-w-[165px] truncate">{locationLabel}</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-4 pt-5 space-y-6">
        <section className="relative overflow-hidden rounded-[2.2rem] border border-white/15 bg-gradient-to-b from-white/[0.08] via-[#090B1A]/90 to-[#04050D] p-6 text-center shadow-2xl">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full border border-dashed border-cyan-400/30" />
          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/15 px-3.5 py-1 text-[10px] font-black tracking-[0.22em] text-violet-200">
              <Radio className="h-3 w-3 text-cyan-400 animate-ping" /> ROADSIDE BANDI + ALL 17 CATEGORIES LIVE
            </span>
            <div className="my-5 flex items-center gap-6">
              <motion.button animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }} onClick={() => { setVoiceActive(true); setTimeout(() => setVoiceActive(false), 900); }} className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-cyan-300 bg-gradient-to-b from-cyan-500/30 via-violet-600/25 to-black shadow-[0_0_70px_rgba(6,182,212,0.6)]">
                <Mic className={`h-8 w-8 ${voiceActive ? 'text-amber-300 animate-bounce' : 'text-cyan-200'}`} />
                <span className="mt-1.5 text-[10px] font-black uppercase text-white">{voiceActive ? 'Listening...' : 'Speak Telugu'}</span>
              </motion.button>
              <button className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-violet-400/50 bg-violet-950/50 text-violet-200">
                <Camera className="h-6 w-6" /><span className="mt-1 text-[9px] font-bold">3D Scan</span>
              </button>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-extrabold text-cyan-200">
              <Bike className="h-4 w-4 text-cyan-300" /> Aero-Bike Express Live • Active Range: {maxDist} km
            </span>
          </div>
        </section>

        <section className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[{ id: 'ALL', label: 'All Hubs (0–8km)' }, { id: 'NEARBY', label: 'Near Me (≤1.5km)' }, { id: 'TRUSTED', label: 'Trusted 99+ Hubs' }, { id: 'RANGE_8KM', label: 'Up to 8km Hubs' }].map((t) => (
              <button key={t.id} onClick={() => setHubTab(t.id as 'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM')} className={`rounded-2xl py-2.5 px-2 text-[11px] font-extrabold border ${hubTab === t.id ? 'border-cyan-400 bg-gradient-to-r from-cyan-500/25 to-violet-500/25 text-white' : 'border-white/10 bg-white/[0.04] text-slate-400'}`}>{t.label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {ALL_CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold border ${category === cat ? 'border-transparent bg-gradient-to-r from-cyan-400 to-violet-400 text-slate-950' : 'border-white/10 bg-white/[0.04] text-slate-300'}`}>{cat}</button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {visibleItems.map((item) => (
            <QuantumProductCard key={item.itemId} item={item} added={basket.some((b) => b.itemId === item.itemId)} onToggle={toggleItem} />
          ))}
        </section>

        {calc && (
          <QuantumCheckoutDock
            total={calc.customerGrandTotal} deliveryFee={calc.deliveryFee}
            maxDist={maxDist} itemCount={basket.length} beaconOpen={beaconOpen} dispatched={dispatched}
            onToggleBeacon={() => setBeaconOpen((v) => !v)} onDispatch={handleDispatch}
          />
        )}
      </main>
    </div>
  );
}
