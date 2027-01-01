'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Sparkles, Bike, LocateFixed, Sun, Moon, ShieldCheck, Star, Plus, Check, Zap, Video, ShoppingBag } from 'lucide-react';
import { calculateQuantumOrder } from '@/core/vallanceEngine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { ALL_CATEGORIES, UNIVERSAL_CATALOG, CatalogProduct } from '@/data/vallanceCatalog';
import { sensory } from '@/lib/sensoryEngine';
import { useQuantumShake } from '@/lib/useQuantumShake';
import { rankBySilentAffinity } from '@/lib/interestEngine';

export default function VallanceSovereign3000() {
  const [darkMode, setDarkMode] = useState(false);
  const [locationLabel, setLocationLabel] = useState('Detect Near Me GPS');
  const [gpsLocked, setGpsLocked] = useState(false);
  const [hubTab, setHubTab] = useState<'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM'>('ALL');
  const [category, setCategory] = useState<string>('All');
  const [viewedCats, setViewedCats] = useState<string[]>(['Roadside Bandi']);
  const [voiceActive, setVoiceActive] = useState(false);
  const [flyOrb, setFlyOrb] = useState<string | null>(null);
  const [beaconOpen, setBeaconOpen] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [basket, setBasket] = useState<CatalogProduct[]>(UNIVERSAL_CATALOG.slice(0, 2));
    const aiRecommended = rankBySilentAffinity(UNIVERSAL_CATALOG, basket, viewedCats).slice(0, 4);

  const triggerShakeSurprise = useCallback(() => {
    sensory.playShakeMagic();
    const pick = UNIVERSAL_CATALOG[Math.floor(Math.random() * UNIVERSAL_CATALOG.length)];
    setBasket((prev) => (prev.some((x) => x.itemId === pick.itemId) ? prev : [...prev, pick]));
    setFlyOrb(pick.te);
    setTimeout(() => setFlyOrb(null), 1600);
  }, []);

  useQuantumShake(triggerShakeSurprise);

  const maxDist = basket.length > 0 ? Math.max(...basket.map((b) => b.distanceKm)) : 1.0;
  const calc = basket.length > 0 ? calculateQuantumOrder('VL-3000', basket, maxDist) : null;
  const minRequired = maxDist <= 3.0 ? 0 : maxDist <= 5.0 ? 349 : 799;
  const shortfall = calc ? Math.max(0, minRequired - calc.itemsMrpTotal) : 0;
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
    sensory.playCrystalAdd();
    setViewedCats((prev) => [...prev, item.catLabel]);
    const exists = basket.some((x) => x.itemId === item.itemId);
    if (!exists) {
      setFlyOrb(item.en);
      setTimeout(() => setFlyOrb(null), 1100);
    }
    setBasket((prev) => (exists ? prev.filter((x) => x.itemId !== item.itemId) : [...prev, item]));
  };
    const handleDispatch = async () => {
    if (!calc || shortfall > 0) return;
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
    <div className={`min-h-screen pb-36 transition-colors duration-500 ${darkMode ? 'bg-[#05060B] text-white' : 'bg-[#F5F7FB] text-slate-900'}`}>
      <header className={`sticky top-0 z-40 border-b px-4 py-3 backdrop-blur-3xl ${darkMode ? 'border-white/10 bg-[#05060B]/85' : 'border-slate-200/80 bg-white/85'}`}>
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white font-black text-xl shadow-md">V</div>
            <div>
              <span className="text-sm font-black tracking-[0.28em] block">VALLANCE</span>
              <span className="text-[9px] font-extrabold tracking-widest text-emerald-600">3000+ SPATIAL OS</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={detectGps} className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-bold ${gpsLocked ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600' : 'border-slate-300 bg-white text-slate-800 shadow-sm'}`}>
              <LocateFixed className="h-3.5 w-3.5 text-emerald-600" /><span className="max-w-[130px] truncate">{locationLabel}</span>
            </button>
            <button onClick={() => setDarkMode((d) => !d)} className={`rounded-full border p-2.5 ${darkMode ? 'border-white/15 bg-white/10 text-amber-300' : 'border-slate-200 bg-white text-slate-700 shadow-sm'}`}>
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>
            <main className="mx-auto max-w-2xl px-4 pt-5 space-y-6">
        <section className={`relative overflow-hidden rounded-[2.4rem] border p-6 text-center shadow-xl ${darkMode ? 'border-white/15 bg-gradient-to-b from-zinc-900 to-black' : 'border-white bg-gradient-to-b from-white via-emerald-50/40 to-sky-50/50'}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3.5 py-1 text-[10px] font-black tracking-[0.2em] text-emerald-600">DIRECT STORE PARITY • 0–8 KM MESH</span>
          <div className="my-5 flex items-center justify-center gap-6">
            <motion.button whileTap={{ scale: 0.92 }} onClick={() => { sensory.playShakeMagic(); setVoiceActive(true); setTimeout(() => setVoiceActive(false), 900); }} className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-slate-950 text-white shadow-xl">
              <Mic className={`h-7 w-7 text-emerald-400 ${voiceActive ? 'animate-bounce' : ''}`} />
              <span className="mt-1 text-[9px] font-black uppercase">{voiceActive ? 'Listening' : 'Speak Telugu'}</span>
            </motion.button>
            <button onClick={triggerShakeSurprise} className={`flex h-16 w-16 flex-col items-center justify-center rounded-full border shadow-sm ${darkMode ? 'border-white/15 bg-white/5 text-amber-300' : 'border-slate-200 bg-white text-slate-800'}`}>
              <Sparkles className="h-5 w-5 text-amber-500" /><span className="mt-0.5 text-[8px] font-black uppercase">Shake</span>
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-600"><Bike className="h-4 w-4" /> Aero-Bike Express • Active Range: {maxDist} km</span>
        </section>

        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-black uppercase tracking-widest opacity-80">✨ Curated For Your Taste</h2>
            <span className="text-[10px] font-bold text-emerald-600">Live Affinity AI</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {aiRecommended.map((rec) => (
              <div key={rec.itemId} onClick={() => toggleItem(rec)} className={`shrink-0 w-44 rounded-3xl border overflow-hidden cursor-pointer ${darkMode ? 'border-white/15 bg-zinc-900' : 'border-white bg-white shadow-md'}`}>
                <img src={rec.img} alt={rec.en} className="h-24 w-full object-cover" />
                <div className="p-3">
                  <p className="text-xs font-black truncate">{rec.te}</p>
                  <p className="text-[10px] opacity-60 truncate">{rec.en}</p>
                  <p className="mt-1 text-sm font-black text-emerald-600">₹{rec.mrp}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[{ id: 'ALL', label: 'All Hubs (0–8km)' }, { id: 'NEARBY', label: 'Near Me (≤1.5km)' }, { id: 'TRUSTED', label: 'Trusted 99+ Hubs' }, { id: 'RANGE_8KM', label: 'Up to 8km Hubs' }].map((t) => (
              <button key={t.id} onClick={() => setHubTab(t.id as 'ALL' | 'TRUSTED' | 'NEARBY' | 'RANGE_8KM')} className={`rounded-2xl py-2.5 text-xs font-extrabold border ${hubTab === t.id ? 'border-slate-950 bg-slate-950 text-white' : darkMode ? 'border-white/10 bg-zinc-900 text-slate-400' : 'border-slate-200 bg-white text-slate-600'}`}>{t.label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {ALL_CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => { setCategory(cat); setViewedCats((p) => [...p, cat]); }} className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold border ${category === cat ? 'border-emerald-600 bg-emerald-600 text-white' : darkMode ? 'border-white/10 bg-zinc-900 text-slate-300' : 'border-slate-200 bg-white text-slate-700'}`}>{cat}</button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          {visibleItems.map((item) => {
            const added = basket.some((b) => b.itemId === item.itemId);
            return (
              <motion.div key={item.itemId} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => { if (info.offset.x > 65 && !added) toggleItem(item); }} className={`overflow-hidden rounded-[2rem] border shadow-lg ${darkMode ? 'border-white/15 bg-zinc-900' : 'border-white bg-white'}`}>
                <div className="relative h-48 w-full bg-slate-200">
                  <img src={item.img} alt={item.en} className="h-full w-full object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-black text-white">⚡ {item.eta} • {item.distanceKm} km</span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black text-slate-900 shadow"><Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {item.trustScore}%</span>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-600"><ShieldCheck className="h-3.5 w-3.5" /> TrueSeal • {item.hubName}</span>
                    <h3 className="mt-1 text-base font-black">{item.te}</h3>
                    <p className="text-xs opacity-65">{item.en}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-xl font-black">₹{item.mrp.toLocaleString()}</span>
                      {item.offlinePrice && <span className="text-xs opacity-45 line-through">₹{item.offlinePrice}</span>}
                    </div>
                  </div>
                  <button onClick={() => toggleItem(item)} className={`shrink-0 inline-flex items-center gap-1.5 rounded-2xl px-5 py-3 text-xs font-black shadow-md ${added ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-950 text-white'}`}>
                    {added ? <><Check className="h-4 w-4" /> Added</> : <><Plus className="h-4 w-4" /> Add</>}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </section>

        {beaconOpen && (
          <div className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs flex justify-between items-center">
            <span className="font-bold">Last-10-Meter Encrypted Camera Beacon Active</span>
            <button onClick={() => setBeaconOpen(false)} className="underline font-bold">Close</button>
          </div>
        )}
      </main>

      <AnimatePresence>
        {flyOrb && (
          <motion.div initial={{ opacity: 0, y: 0, scale: 0.8 }} animate={{ opacity: 1, y: -30, scale: 1 }} exit={{ opacity: 0, y: 120, scale: 0.3 }} className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 rounded-full bg-slate-950 text-white px-4 py-2 text-xs font-black shadow-2xl flex items-center gap-2 border border-emerald-400">
            <ShoppingBag className="h-4 w-4 text-emerald-400" /> + {flyOrb} → 3D Pod
          </motion.div>
        )}
      </AnimatePresence>

      {calc && (
        <div className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-2xl rounded-full bg-slate-950 text-white px-5 py-3.5 flex items-center justify-between shadow-2xl border border-white/15">
          <div>
            <p className="text-[10px] font-bold text-emerald-400">{shortfall > 0 ? `Add ₹${shortfall} for ${maxDist}km Express` : calc.deliveryFee === 0 ? 'VIP PASS FREE DELIVERY!' : `Delivery: ₹${calc.deliveryFee} (${maxDist}km)`}</p>
            <p className="text-lg font-black">₹{calc.customerGrandTotal.toLocaleString()} <span className="text-xs font-normal text-slate-400">({basket.length} items)</span></p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setBeaconOpen((v) => !v)} className="rounded-full bg-white/10 p-3 text-emerald-400"><Video className="h-4 w-4" /></button>
            <button onClick={handleDispatch} disabled={shortfall > 0} className={`flex items-center gap-1.5 rounded-full px-5 py-3 text-xs font-black ${shortfall > 0 ? 'bg-white/10 text-slate-500' : 'bg-emerald-400 text-slate-950'}`}>
              <Zap className="h-4 w-4" /> {dispatched ? 'Dispatched!' : 'Dispatch'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
