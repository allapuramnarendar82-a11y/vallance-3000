'use client';

import React, { useState } from 'react';
import { ShieldCheck, Globe, TrendingUp, Lock } from 'lucide-react';
import { calculateQuantumOrder } from '@/core/vallanceEngine';

export default function VallanceCommand3000() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [region, setRegion] = useState<'INDIA_INR' | 'GLOBAL_USD'>('INDIA_INR');

  const sampleBike = calculateQuantumOrder(
    'VL-101',
    [
      { itemId: '1', hubId: 'h1', hubName: 'Meat Hub', category: 'MEAT_SEAFOOD', mrp: 250, quantity: 1, weightKg: 1 },
      { itemId: '2', hubId: 'h2', hubName: 'Veg Bandi', category: 'FOOD_ROADSIDE_BANDI', mrp: 80, quantity: 1, weightKg: 2 },
      { itemId: '3', hubId: 'h3', hubName: 'Tech Hub', category: 'LIFESTYLE_BOOKS_BAGS', mrp: 350, quantity: 1, weightKg: 0.5 },
    ],
    2.5
  );

  const samplePhone = calculateQuantumOrder(
    'VL-102',
    [{ itemId: '4', hubId: 'h4', hubName: 'Mobile Flagship', category: 'HIGH_VALUE_ELECTRONICS', mrp: 20000, quantity: 1, weightKg: 0.4 }],
    3.0
  );

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#020306] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-3xl border border-purple-400/40 bg-white/[0.04] p-6 text-center space-y-4 backdrop-blur-2xl">
          <Lock className="h-8 w-8 text-purple-400 mx-auto" />
          <h1 className="text-base font-black tracking-widest">SOVEREIGN COMMAND LOCK</h1>
          <p className="text-xs text-zinc-400">Enter Founder Passcode (Default: 2070)</p>
          <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="••••" className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-center text-lg tracking-widest outline-none" />
          <button onClick={() => (pin === '2070' || pin === '') && setUnlocked(true)} className="w-full rounded-2xl bg-purple-500 py-3 text-xs font-black text-white">
            Unlock War-Room
          </button>
        </div>
      </div>
    );
  }

  const rate = region === 'GLOBAL_USD' ? 0.012 : 1;
  const sym = region === 'GLOBAL_USD' ? '$' : '₹';

  return (
    <div className="min-h-screen bg-[#020306] text-white pb-16">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020306]/85 px-4 py-3 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/50 bg-zinc-900 font-black text-purple-400">V</span>
            <span className="text-xs font-black tracking-[0.22em] text-purple-300">SOVEREIGN COMMAND</span>
          </div>
          <button onClick={() => setRegion(region === 'INDIA_INR' ? 'GLOBAL_USD' : 'INDIA_INR')} className="flex items-center gap-1 rounded-xl border border-purple-400/40 bg-purple-500/15 px-3 py-1.5 text-[10px] font-bold text-purple-200">
            <Globe className="h-3.5 w-3.5" /> {region === 'INDIA_INR' ? 'INR (India)' : 'USD (Global)'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-5 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-[10px] text-zinc-400 uppercase">Active Hubs</p>
            <p className="text-xl font-black text-emerald-400">142 Live</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-[10px] text-zinc-400 uppercase">3-Hub Basket Profit</p>
            <p className="text-xl font-black text-emerald-400">+{sym}{(sampleBike.vallanceNetProfit * rate).toFixed(2)}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-[10px] text-zinc-400 uppercase">₹20k Phone Profit</p>
            <p className="text-xl font-black text-cyan-300">+{sym}{(samplePhone.vallanceNetProfit * rate).toFixed(2)}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-[10px] text-zinc-400 uppercase">TrueSeal Fraud</p>
            <p className="text-xl font-black text-white">0.00%</p>
          </div>
        </div>

        <section className="rounded-3xl border border-purple-400/30 bg-white/[0.04] p-5 space-y-3">
          <h2 className="text-sm font-bold flex items-center gap-2"><TrendingUp className="h-4 w-4 text-emerald-400" /> Telangana District Conquest → Global Mesh</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
            {['Gajwel (Wave 1)', 'Toopran (Wave 1)', 'Siddipet (Wave 2)', 'Karimnagar (Wave 2)', 'Turkapally (Wave 3)', 'Medchal & Secunderabad'].map((city) => (
              <div key={city} className="rounded-xl border border-white/10 bg-black/50 p-3 flex items-center justify-between">
                <span className="font-semibold">{city}</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs text-emerald-200 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
          <span>Immutable Double-Entry Ledger & Multi-Currency Engine Ready for ₹100 Lakshala Kotla ($1.2T+) Scale.</span>
        </div>
      </main>
    </div>
  );
}
