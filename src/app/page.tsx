'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Mic, Camera, Bike, Radio, LocateFixed, Sun, Moon, Sparkles } from 'lucide-react';
import { calculateQuantumOrder } from '@/core/vallanceEngine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { ALL_CATEGORIES, UNIVERSAL_CATALOG, CatalogProduct } from '@/data/vallanceCatalog';
import { QuantumProductCard } from '@/components/QuantumProductCard';
import { QuantumCheckoutDock } from '@/components/QuantumCheckoutDock';
import { sensory } from '@/lib/sensoryEngine';
import { useQuantumShake } from '@/lib/useQuantumShake';

export default function VallanceConsumer3000() {
  const [lightMode, setLightMode] = useState(false);
  const [locationLabel, setLocationLabel] = useState('Detect My Exact Location');
  const [gpsLocked, setGpsLocked] = useState(false);
  const [hubTab, setHubTab] = useState<'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM'>('ALL');
  const [category, setCategory] = useState<string>('All');
  const [voiceActive, setVoiceActive] = useState(false);
  const [shakeToast, setShakeToast] = useState(false);
  const [beaconOpen, setBeaconOpen] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [basket, setBasket] = useState<CatalogProduct[]>(UNIVERSAL_CATALOG.slice(0, 3));

  const triggerShakeRoulette = useCallback(() => {
    sensory.playShakeMagic();
    const randomItem = UNIVERSAL_CATALOG[Math.floor(Math.random() * UNIVERSAL_CATALOG.length)];
    setBasket((prev) => (prev.some((x) => x.itemId === randomItem.itemId) ? prev : [...prev, randomItem]));
    setShakeToast(true);
    setTimeout(() => setShakeToast(false), 2600);
  }, []);

  useQuantumShake(triggerShakeRoulette);

  const maxDist = basket.length > 0 ? Math.max(...basket.map((b) => b.distanceKm)) : 1.0;
  const calc = basket.length > 0 ? calculateQuantumOrder('VL-3000', basket, maxDist) : null;
    const detectGps = () => {
    sensory.playCrystalAdd();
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
    sensory.playQuantumDispatch();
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
    <div className={`min-h-screen pb-36 transition-colors duration-300 ${lightMode ? 'bg-[#F4F7FB] text-slate-900' : 'bg-[#03040A] text-white'}`}>
      <header className={`sticky top-0 z-40 border-b px-4 py-3 backdrop-blur-2xl ${lightMode ? 'border-slate-200 bg-white/85' : 'border-white/10 bg-[#03040A]/85'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 font-black text-slate-950 text-xl shadow-lg">V</div>
            <div>
              <span className="text-sm font-black tracking-[0.26em] block">VALLANCE</span>
              <span className="text-[9px] font-extrabold tracking-widest text-cyan-400">3000+ SPATIAL OS</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={detectGps} className={`flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-[11px] font-bold ${gpsLocked ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400' : 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300'}`}>
              <LocateFixed className="h-3.5 w-3.5" /><span className="max-w-[125px] truncate">{locationLabel}</span>
            </button>
            <button onClick={() => setLightMode((m) => !m)} className={`rounded-2xl border p-2 ${lightMode ? 'border-slate-200 bg-slate-100 text-slate-800' : 'border-white/15 bg-white/10 text-amber-300'}`}>
              {lightMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-5 space-y-5">
        {shakeToast && (
          <div className="rounded-2xl border border-cyan-400 bg-cyan-500/20 p-3 text-center text-xs font-black text-cyan-200 animate-pulse">
            ⚡ QUANTUM SHAKE DETECTED — SURPRISE CRAVING ADDED TO 3D BAG!
          </div>
        )}

        <section className={`relative overflow-hidden rounded-[2.2rem] border p-6 text-center shadow-2xl ${lightMode ? 'border-slate-200 bg-gradient-to-b from-white to-cyan-50/60' : 'border-cyan-400/25 bg-gradient-to-b from-cyan-950/35 via-[#070A17] to-[#03040A]'}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/15 px-3.5 py-1 text-[10px] font-black tracking-[0.2em] text-violet-300">
            <Radio className="h-3 w-3 text-cyan-400 animate-ping" /> 3000+ NEURAL VOICE & KINETIC MESH
          </span>
          <div className="my-5 flex items-center justify-center gap-6">
            <motion.button animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }} onClick={() => { sensory.playShakeMagic(); setVoiceActive(true); setTimeout(() => setVoiceActive(false), 900); }} className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-sky-300 to-violet-500 text-slate-950 shadow-[0_0_55px_rgba(6,182,212,0.55)]">
              <Mic className={`h-8 w-8 ${voiceActive ? 'animate-bounce' : ''}`} />
              <span className="mt-1 text-[10px] font-black uppercase">{voiceActive ? 'Listening...' : 'Speak Telugu'}</span>
            </motion.button>
            <button onClick={triggerShakeRoulette} className={`flex h-16 w-16 flex-col items-center justify-center rounded-2xl border ${lightMode ? 'border-slate-200 bg-white text-slate-700' : 'border-white/15 bg-white/5 text-cyan-300'}`}>
              <Sparkles className="h-6 w-6" /><span className="mt-1 text-[9px] font-bold">Shake / Mix</span>
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/15 border border-cyan-400/30 px-3.5 py-1.5 text-xs font-extrabold text-cyan-300">
            <Bike className="h-4 w-4" /> Aero-Bike Express Live • Active Range: {maxDist} km
          </span>
        </section>

        <section className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[{ id: 'ALL', label: 'All Hubs (0–8km)' }, { id: 'NEARBY', label: 'Near Me (≤1.5km)' }, { id: 'TRUSTED', label: 'Trusted 99+ Hubs' }, { id: 'RANGE_8KM', label: 'Up to 8km Hubs' }].map((t) => (
              <button key={t.id} onClick={() => setHubTab(t.id as 'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM')} className={`rounded-2xl py-2.5 text-xs font-extrabold border ${hubTab === t.id ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300' : lightMode ? 'border-slate-200 bg-white text-slate-600' : 'border-white/10 bg-white/[0.04] text-slate-400'}`}>{t.label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {ALL_CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold border ${category === cat ? 'border-transparent bg-gradient-to-r from-cyan-400 to-violet-400 text-slate-950' : lightMode ? 'border-slate-200 bg-white text-slate-700' : 'border-white/10 bg-white/[0.05] text-slate-300'}`}>{cat}</button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4">
          {visibleItems.map((item) => (
            <QuantumProductCard key={item.itemId} item={item} added={basket.some((b) => b.itemId === item.itemId)} lightMode={lightMode} onToggle={toggleItem} />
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
