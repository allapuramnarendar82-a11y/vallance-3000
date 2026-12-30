'use client';

import React, { useState } from 'react';
import { Mic, Camera, Zap, Video, Plus, Trash2, Bike, Truck, Package, Radio, CheckCircle2 } from 'lucide-react';
import { calculateQuantumOrder, QuantumBasketLine } from '@/core/vallanceEngine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

const CATALOG: (QuantumBasketLine & { te: string; en: string; tag: string })[] = [
  { itemId: 'u-1', hubId: 'h-1', hubName: 'Gajwel Fresh Meat Hub', category: 'MEAT_SEAFOOD', te: 'ఫ్రెష్ కోడి కూర (1kg)', en: 'Fresh Chicken Curry Cut', mrp: 220, quantity: 1, weightKg: 1.0, tag: 'Aero-Bike • 14m' },
  { itemId: 'u-2', hubId: 'h-2', hubName: 'Lakshmi Harvest Bandi #04', category: 'FOOD_ROADSIDE_BANDI', te: 'నాటు టమాటా & కొత్తిమీర', en: 'Farm Tomatoes & Herbs', mrp: 65, quantity: 1, weightKg: 2.0, tag: 'Aero-Bike • 14m' },
  { itemId: 'u-3', hubId: 'h-3', hubName: 'Pragnapur Flagship Mobiles', category: 'HIGH_VALUE_ELECTRONICS', te: '5G స్మార్ట్‌ఫోన్ (Open-Box OTP)', en: '5G Flagship Smartphone', mrp: 20000, quantity: 1, weightKg: 0.4, tag: 'Aero-Bike OTP' },
  { itemId: 'u-4', hubId: 'h-4', hubName: 'Siddipet Mega Appliances Hub', category: 'HEAVY_APPLIANCES_VAN', te: 'డబుల్ డోర్ స్మార్ట్ ఫ్రిడ్జ్ (340L)', en: '340L AI Refrigerator', mrp: 42000, quantity: 1, weightKg: 68.0, tag: 'Electro-Van • 45m' },
  { itemId: 'u-5', hubId: 'h-5', hubName: 'Telangana Global B2B Hub', category: 'WHOLESALE_TRUCK_LOAD', te: 'హోల్‌సేల్ రైస్ ప్యాలెట్ (1.2 Ton)', en: 'Commercial Pallet (1,200 kg)', mrp: 185000, quantity: 1, weightKg: 1200.0, tag: 'Titan Truck' },
];

export default function VallanceConsumer3000() {
  const [town, setTown] = useState('Gajwel');
  const [distanceKm, setDistanceKm] = useState(2.8);
  const [voicePulse, setVoicePulse] = useState(false);
  const [beacon, setBeacon] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [basket, setBasket] = useState(CATALOG.slice(0, 2));

  const calc = basket.length > 0 ? calculateQuantumOrder('VL-3000', basket, distanceKm) : null;

  const triggerVoice = () => {
    setVoicePulse(true);
    setTimeout(() => {
      if (!basket.some((i) => i.itemId === 'u-3')) setBasket((p) => [...p, CATALOG[2]]);
      setVoicePulse(false);
    }, 800);
  };

  const dispatchQuantumOrder = async () => {
    if (!calc) return;
    if (isSupabaseConfigured) {
      await supabase.from('live_orders').insert({
        town,
        customer_items: basket,
        items_mrp: calc.itemsMrpTotal,
        delivery_fee: calc.deliveryFee,
        grand_total: calc.customerGrandTotal,
        partner_share: calc.partnerShareTotal,
        envoy_apex_pay: calc.envoyApexTotal,
        vallance_net_profit: calc.vallanceNetProfit,
        assigned_fleet: calc.assignedFleet,
      });
    }
    setDispatched(true);
    setTimeout(() => setDispatched(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#020306] text-white pb-28">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020306]/85 px-4 py-3 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/50 bg-zinc-900 font-black text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.45)]">V</span>
            <div>
              <span className="text-xs font-black tracking-[0.28em] text-white block">VALLANCE</span>
              <span className="text-[9px] font-bold text-emerald-400">3000+ NEURAL COMMERCE</span>
            </div>
          </div>
          <select value={town} onChange={(e) => setTown(e.target.value)} className="rounded-xl border border-emerald-400/30 bg-zinc-950 px-3 py-1.5 text-xs font-bold text-emerald-300">
            {['Gajwel', 'Toopran', 'Siddipet', 'Karimnagar', 'Turkapally', 'Medchal', 'Secunderabad'].map((t) => <option key={t} value={t}>{t} Hub</option>)}
          </select>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-5 space-y-5">
        <section className="relative overflow-hidden rounded-[2rem] border border-emerald-400/30 bg-gradient-to-b from-emerald-950/35 via-zinc-950 to-black p-6 text-center shadow-[0_0_70px_rgba(16,185,129,0.18)]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[10px] font-black tracking-[0.22em] text-emerald-300">
            <Radio className="h-3 w-3 animate-pulse" /> {town.toUpperCase()} PLANETARY MESH LIVE
          </span>
          <div className="my-5 flex items-center justify-center gap-6">
            <button onClick={triggerVoice} className="animate-orbit flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-emerald-400/75 bg-zinc-950 shadow-[0_0_60px_rgba(16,185,129,0.55)] active:scale-95 transition">
              <Mic className={`h-8 w-8 ${voicePulse ? 'text-amber-300 animate-bounce' : 'text-emerald-300'}`} />
              <span className="mt-1.5 text-[10px] font-black uppercase tracking-wider">{voicePulse ? 'Neural Sync' : 'Speak Telugu'}</span>
            </button>
            <button onClick={triggerVoice} className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-950/30 text-cyan-300 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
              <Camera className="h-6 w-6" /><span className="mt-1 text-[9px] font-bold">3D Scan</span>
            </button>
          </div>
          {calc && (
            <div className="flex flex-wrap justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-extrabold text-emerald-300">
                {calc.assignedFleet === 'AERO_BIKE' && <Bike className="h-4 w-4" />}
                {calc.assignedFleet === 'ELECTRO_VAN' && <Truck className="h-4 w-4 text-cyan-300" />}
                {calc.assignedFleet === 'TITAN_TRUCK' && <Package className="h-4 w-4 text-amber-300" />}
                {calc.assignedFleet.replace('_', ' ')} ({calc.totalWeightKg} kg)
              </span>
              {[2.8, 6.5, 25].map((km) => (
                <button key={km} onClick={() => setDistanceKm(km)} className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold border ${distanceKm === km ? 'border-emerald-400 bg-emerald-500/25 text-white' : 'border-white/10 text-zinc-400'}`}>{km} km</button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-2.5">
          {CATALOG.map((item) => {
            const added = basket.some((b) => b.itemId === item.itemId);
            return (
              <div key={item.itemId} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-xl">
                <div>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-300">{item.tag}</span>
                  <p className="mt-1 text-xs font-bold">{item.te}</p>
                  <p className="text-[11px] text-zinc-400">{item.en} • {item.hubName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black">₹{item.mrp.toLocaleString()}</span>
                  <button onClick={() => added ? setBasket((p) => p.filter((x) => x.itemId !== item.itemId)) : setBasket((p) => [...p, item])} className={`flex h-9 w-9 items-center justify-center rounded-xl font-bold ${added ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/30'}`}>
                    {added ? <Trash2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {beacon && (
          <div className="rounded-3xl border border-cyan-400/50 bg-cyan-950/40 p-4 text-xs text-cyan-200 flex justify-between items-center">
            <span>Last-10-Meter Live Encrypted Vision Beacon Active (Zero Phone Exposure)</span>
            <button onClick={() => setBeacon(false)} className="underline">Close</button>
          </div>
        )}
      </main>

      {calc && (
        <div className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-2xl rounded-3xl border border-emerald-400/40 bg-zinc-950/95 p-4 backdrop-blur-3xl flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.9)]">
          <div>
            <p className="text-[11px] text-zinc-400">{calc.assignedFleet.replace('_', ' ')} • <strong className="text-emerald-400">{calc.deliveryFee === 0 ? 'VIP PASS FREE' : `₹${calc.deliveryFee} Logistics`}</strong></p>
            <p className="text-xl font-black">₹{calc.customerGrandTotal.toLocaleString()}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setBeacon(true)} className="flex items-center gap-1 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-2.5 text-xs font-bold text-cyan-300"><Video className="h-4 w-4" /> Beacon</button>
            <button onClick={dispatchQuantumOrder} className="flex items-center gap-1 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-300 px-4 py-2.5 text-xs font-black text-zinc-950 shadow-[0_0_25px_rgba(16,185,129,0.5)]">
              {dispatched ? <><CheckCircle2 className="h-4 w-4" /> Sent to Hub!</> : <><Zap className="h-4 w-4" /> Dispatch</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
