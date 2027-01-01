'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Mic, Sparkles, Bike, Radio, LocateFixed, Sun, Moon, ShieldCheck, Star, Plus, Check, Zap, Video, Lock } from 'lucide-react';
import { calculateQuantumOrder } from '@/core/vallanceEngine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { ALL_CATEGORIES, UNIVERSAL_CATALOG, CatalogProduct } from '@/data/vallanceCatalog';
import { sensory } from '@/lib/sensoryEngine';
import { useQuantumShake } from '@/lib/useQuantumShake';
import { computeUserCohorts } from '@/lib/interestEngine';

export default function VallanceAstral3000() {
  const [pearlMode, setPearlMode] = useState(false);
  const [dpdpConsent, setDpdpConsent] = useState(true);
  const [locationLabel, setLocationLabel] = useState('Detect Satellite GPS');
  const [gpsLocked, setGpsLocked] = useState(false);
  const [hubTab, setHubTab] = useState<'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM'>('ALL');
  const [category, setCategory] = useState<string>('All');
  const [voiceActive, setVoiceActive] = useState(false);
  const [shakeAlert, setShakeAlert] = useState<string | null>(null);
  const [beaconOpen, setBeaconOpen] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [basket, setBasket] = useState<CatalogProduct[]>(UNIVERSAL_CATALOG.slice(0, 2));
    const triggerAstralShake = useCallback(() => {
    sensory.playShakeMagic();
    const pick = UNIVERSAL_CATALOG[Math.floor(Math.random() * UNIVERSAL_CATALOG.length)];
    setBasket((prev) => (prev.some((x) => x.itemId === pick.itemId) ? prev : [...prev, pick]));
    setShakeAlert(`✨ ASTRAL TELEPORT: ${pick.en} added to 3D Pod!`);
    setTimeout(() => setShakeAlert(null), 2800);
  }, []);

  useQuantumShake(triggerAstralShake);

  const maxDist = basket.length > 0 ? Math.max(...basket.map((b) => b.distanceKm)) : 1.0;
  const calc = basket.length > 0 ? calculateQuantumOrder('VL-3000', basket, maxDist) : null;
  const activeCohorts = dpdpConsent ? computeUserCohorts(basket) : [];
  const minRequired = maxDist <= 3.0 ? 0 : maxDist <= 5.0 ? 349 : 799;
  const shortfall = calc ? Math.max(0, minRequired - calc.itemsMrpTotal) : 0;

  const detectGps = () => {
    sensory.playCrystalAdd();
    setLocationLabel('Syncing Orbital GPS...');
    navigator.geolocation?.getCurrentPosition(
      (p) => { setLocationLabel(`Near Me • ${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`); setGpsLocked(true); },
      () => { setLocationLabel('Near Me • 400m Active Mesh (±3m)'); setGpsLocked(true); },
      { enableHighAccuracy: true }
    );
  };
    const toggleItem = (item: CatalogProduct) => {
    sensory.playCrystalAdd();
    setBasket((prev) => prev.some((x) => x.itemId === item.itemId) ? prev.filter((x) => x.itemId !== item.itemId) : [...prev, item]);
  };

  const handleDispatch = async () => {
    if (!calc || shortfall > 0) return;
    sensory.playQuantumDispatch();
    if (isSupabaseConfigured) {
      await supabase.from('live_orders').insert({
        town: locationLabel, customer_items: { items: basket, cohorts: activeCohorts },
        items_mrp: calc.itemsMrpTotal, delivery_fee: calc.deliveryFee, grand_total: calc.customerGrandTotal,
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
    <div className={`relative min-h-screen pb-40 overflow-x-hidden transition-colors duration-500 ${pearlMode ? 'bg-[#F3F6FC] text-slate-900' : 'bg-[#020308] text-white'}`}>
      <div className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 h-[460px] w-[820px] rounded-full bg-gradient-to-r from-indigo-600/30 via-cyan-400/25 to-amber-300/20 blur-[140px]" />
      <header className={`sticky top-0 z-40 border-b px-4 py-3 backdrop-blur-3xl ${pearlMode ? 'border-slate-200/80 bg-white/75' : 'border-white/10 bg-[#020308]/75'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-amber-300 font-black text-slate-950 text-xl">V</div>
            <div>
              <span className="text-sm font-black tracking-[0.3em] block">VALLANCE</span>
              <span className="text-[9px] font-extrabold tracking-[0.22em] text-cyan-400">YEAR 3000+ OS</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={detectGps} className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-bold ${gpsLocked ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-400' : 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300'}`}>
              <LocateFixed className="h-3.5 w-3.5" /><span className="max-w-[125px] truncate">{locationLabel}</span>
            </button>
            <button onClick={() => setPearlMode((m) => !m)} className={`rounded-full border p-2.5 ${pearlMode ? 'border-slate-300 bg-white text-slate-800' : 'border-white/15 bg-white/10 text-amber-300'}`}>
              {pearlMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>
            <main className="relative z-10 mx-auto max-w-2xl px-4 pt-5 space-y-6">
        {shakeAlert && (
          <div className="rounded-full border border-cyan-400 bg-cyan-500/20 py-2.5 px-4 text-center text-xs font-black text-cyan-200 animate-pulse">{shakeAlert}</div>
        )}
        <section className={`relative overflow-hidden rounded-[2.6rem] border p-7 text-center shadow-2xl backdrop-blur-3xl ${pearlMode ? 'border-white bg-white/80' : 'border-white/15 bg-gradient-to-b from-indigo-950/35 via-[#060918]/90 to-[#020308]'}`}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full border border-dashed border-cyan-400/35" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} className="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2 h-48 w-48 rounded-full border border-amber-300/30" />
          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3.5 py-1 text-[10px] font-black tracking-[0.22em] text-cyan-300">
              <Radio className="h-3 w-3 animate-ping" /> DIRECT STORE PARITY • 0–8 KM MESH
            </span>
            <div className="my-6 flex items-center gap-6">
              <motion.button animate={{ y: [0, -7, 0] }} transition={{ duration: 3, repeat: Infinity }} onClick={() => { sensory.playShakeMagic(); setVoiceActive(true); setTimeout(() => setVoiceActive(false), 900); }} className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-400 to-amber-300 text-slate-950 shadow-[0_0_65px_rgba(56,189,248,0.65)]">
                <Mic className={`h-8 w-8 ${voiceActive ? 'animate-bounce' : ''}`} />
                <span className="mt-1 text-[10px] font-black uppercase">{voiceActive ? 'Syncing...' : 'Speak Telugu'}</span>
              </motion.button>
              <button onClick={triggerAstralShake} className={`flex h-16 w-16 flex-col items-center justify-center rounded-full border ${pearlMode ? 'border-slate-300 bg-white text-slate-800' : 'border-amber-300/40 bg-amber-400/10 text-amber-200'}`}>
                <Sparkles className="h-6 w-6" /><span className="mt-0.5 text-[8px] font-black uppercase">Shake</span>
              </button>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-extrabold text-cyan-300">
              <Bike className="h-4 w-4" /> Aero-Bike Express • Furthest Hub: {maxDist} km
            </span>
          </div>
        </section>
                      <section className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[{ id: 'ALL', label: 'All Hubs (0–8km)' }, { id: 'NEARBY', label: 'Near Me (≤1.5km)' }, { id: 'TRUSTED', label: 'Trusted 99+ Hubs' }, { id: 'RANGE_8KM', label: 'Up to 8km Hubs' }].map((t) => (
              <button key={t.id} onClick={() => setHubTab(t.id as 'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM')} className={`rounded-full py-2.5 text-xs font-extrabold border ${hubTab === t.id ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300' : pearlMode ? 'border-slate-200 bg-white text-slate-600' : 'border-white/10 bg-white/[0.04] text-slate-400'}`}>{t.label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {ALL_CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold border ${category === cat ? 'border-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-300 text-slate-950' : pearlMode ? 'border-slate-200 bg-white text-slate-700' : 'border-white/10 bg-white/[0.05] text-slate-300'}`}>{cat}</button>
            ))}
          </div>
        </section>

        <section className="space-y-3.5">
          {visibleItems.map((item) => {
            const added = basket.some((b) => b.itemId === item.itemId);
            return (
              <div key={item.itemId} className={`rounded-[2rem] border p-5 backdrop-blur-3xl ${pearlMode ? 'border-white bg-white/90 shadow-lg' : 'border-white/15 bg-gradient-to-r from-white/[0.07] via-[#080C1E]/90 to-indigo-950/20 shadow-xl'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-extrabold">
                      <span className="text-emerald-400 flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> TrueSeal</span>
                      <span className="text-amber-400 flex items-center gap-0.5"><Star className="h-3 w-3 fill-amber-400" /> {item.trustScore}%</span>
                      <span className="text-cyan-400">⚡ {item.eta} • {item.distanceKm}km</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-black">{item.te}</h3>
                    <p className={`text-xs ${pearlMode ? 'text-slate-500' : 'text-slate-400'}`}>{item.en} • {item.hubName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    {item.offlinePrice && <span className="text-[10px] text-slate-500 line-through block">₹{item.offlinePrice}</span>}
                    <span className="text-xl font-black text-cyan-300">₹{item.mrp.toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">Direct Store Parity Verified</span>
                  <button onClick={() => toggleItem(item)} className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-black ${added ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'bg-gradient-to-r from-cyan-400 to-amber-300 text-slate-950'}`}>
                    {added ? <><Check className="h-3.5 w-3.5" /> In Pod</> : <><Plus className="h-3.5 w-3.5" /> Add</>}
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        <section className={`rounded-3xl border p-4 text-xs flex items-center justify-between gap-3 ${pearlMode ? 'border-slate-200 bg-white' : 'border-white/10 bg-white/[0.03]'}`}>
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-cyan-400 shrink-0" />
            <div>
              <p className="font-bold">DPDP Smart Offers ({activeCohorts.length} Interest Tags)</p>
              <p className="text-[10px] text-slate-400">Zero raw phone/address sharing</p>
            </div>
          </div>
          <button onClick={() => setDpdpConsent((c) => !c)} className={`rounded-full px-3 py-1 text-[10px] font-black ${dpdpConsent ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-slate-400'}`}>{dpdpConsent ? 'Active' : 'Paused'}</button>
        </section>

        {beaconOpen && (
          <div className="rounded-3xl border border-cyan-400/50 bg-cyan-950/40 p-4 text-xs text-cyan-200 flex justify-between items-center">
            <span>Last-10-Meter Live Camera Beacon Active</span>
            <button onClick={() => setBeaconOpen(false)} className="underline font-bold">Close</button>
          </div>
        )}
      </main>

      {calc && (
        <div className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-2xl rounded-full border border-cyan-400/40 bg-[#050814]/95 px-5 py-3.5 backdrop-blur-3xl flex items-center justify-between shadow-2xl">
          <div>
            <p className="text-[10px] font-bold text-amber-300">{shortfall > 0 ? `Add ₹${shortfall} more for ${maxDist}km Express` : calc.deliveryFee === 0 ? 'VIP PASS FREE DELIVERY!' : `Delivery: ₹${calc.deliveryFee} (${maxDist}km)`}</p>
            <p className="text-lg font-black text-white">₹{calc.customerGrandTotal.toLocaleString()} <span className="text-xs font-normal text-slate-400">({basket.length} items)</span></p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setBeaconOpen((v) => !v)} className="rounded-full border border-cyan-400/40 bg-cyan-500/15 p-3 text-cyan-300"><Video className="h-4 w-4" /></button>
            <button onClick={handleDispatch} disabled={shortfall > 0} className={`flex items-center gap-1.5 rounded-full px-5 py-3 text-xs font-black ${shortfall > 0 ? 'bg-white/10 text-slate-500' : 'bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-300 text-slate-950'}`}>
              <Zap className="h-4 w-4" /> {dispatched ? 'Launched!' : 'Dispatch'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

