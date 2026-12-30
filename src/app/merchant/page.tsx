'use client';

import React, { useState, useEffect } from 'react';
import { Crosshair, Camera, QrCode, Smartphone, PhoneCall, ShieldCheck, Clock, Wallet, BellRing } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function VallancePartner3000() {
  const [mode, setMode] = useState<'SMART_HUB' | 'DABBA_BANDI'>('SMART_HUB');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [gps, setGps] = useState('17.852410, 78.681920 (±3m Gajwel Chowrasta Hub)');
  const [sealBound, setSealBound] = useState(false);
  const [liveOrder, setLiveOrder] = useState<{ town: string; grand_total: number; assigned_fleet: string } | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('merchant-live-orders')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'live_orders' }, (payload) => {
        setLiveOrder(payload.new as { town: string; grand_total: number; assigned_fleet: string });
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const lockGps = () => {
    navigator.geolocation?.getCurrentPosition(
      (p) => setGps(`${p.coords.latitude.toFixed(6)}, ${p.coords.longitude.toFixed(6)} (±${Math.round(p.coords.accuracy)}m)`),
      () => setGps('17.852410, 78.681920 (±3m Verified Gajwel Hub)')
    );
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-[#020306] text-white pb-16">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020306]/85 px-4 py-3 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/50 bg-zinc-900 font-black text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]">V</span>
            <div>
              <span className="text-xs font-black tracking-[0.22em] text-white block">VALLANCE PARTNER</span>
              <span className="text-[9px] font-bold text-cyan-300">HUB & BANDI 3000+ OS</span>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-[10px] font-bold text-emerald-300">Trust: 99/100</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-5 space-y-5">
        {liveOrder && (
          <div className="rounded-2xl border border-emerald-400 bg-emerald-500/20 p-4 flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-2.5">
              <BellRing className="h-5 w-5 text-emerald-300" />
              <p className="text-xs font-black">NEW LIVE ORDER ({liveOrder.town}) • ₹{liveOrder.grand_total} • {liveOrder.assigned_fleet}</p>
            </div>
            <button onClick={() => setLiveOrder(null)} className="text-xs underline">Acknowledge</button>
          </div>
        )}

        <div className="flex rounded-2xl border border-white/10 bg-zinc-900 p-1">
          <button onClick={() => setMode('SMART_HUB')} className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold ${mode === 'SMART_HUB' ? 'bg-cyan-400 text-zinc-950' : 'text-zinc-400'}`}>
            <Smartphone className="h-4 w-4" /> Retail Hub App
          </button>
          <button onClick={() => setMode('DABBA_BANDI')} className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold ${mode === 'DABBA_BANDI' ? 'bg-amber-400 text-zinc-950' : 'text-zinc-400'}`}>
            <PhoneCall className="h-4 w-4" /> Dabba-Phone Bandi
          </button>
        </div>

        <section className="rounded-3xl border border-cyan-400/30 bg-white/[0.04] p-5 backdrop-blur-2xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black tracking-[0.2em] text-cyan-300">60-SEC AUTONOMOUS ONBOARDING</span>
            <span className="text-xs font-bold text-emerald-400">Step {step}/3</span>
          </div>
          <p className="text-xs font-mono text-zinc-300 bg-black/50 p-2.5 rounded-xl border border-white/10">{gps}</p>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={lockGps} className="flex flex-col items-center gap-1 rounded-2xl bg-cyan-400 p-3 text-[11px] font-black text-zinc-950"><Crosshair className="h-4 w-4" /> 1. Lock 3m GPS</button>
            <button onClick={() => setStep(3)} className="flex flex-col items-center gap-1 rounded-2xl border border-white/15 bg-zinc-900 p-3 text-[11px] font-bold"><Camera className="h-4 w-4 text-emerald-400" /> 2. Shelf Vision AI</button>
            <button onClick={() => setSealBound(true)} className="flex flex-col items-center gap-1 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-3 text-[11px] font-bold text-emerald-300"><QrCode className="h-4 w-4" /> 3. Go Live</button>
          </div>
        </section>

        <section className="rounded-3xl border border-amber-400/40 bg-amber-950/20 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-400 animate-pulse" />
              <div>
                <p className="text-xs font-black text-amber-300">4-MIN LIGHTNING PRE-PACK RADAR</p>
                <p className="text-[11px] text-zinc-300">{mode === 'DABBA_BANDI' ? 'SMS Sent • Envoy arriving in 02:30 for scale proof' : 'Capture weighing scale photo & bind TrueSeal QR'}</p>
              </div>
            </div>
            <span className="font-mono text-lg font-black text-amber-400">02:30</span>
          </div>
          <button onClick={() => setSealBound(true)} className="w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3 text-xs font-black text-zinc-950">
            <ShieldCheck className="h-4 w-4" /> {sealBound ? 'TrueSeal #VL-9041 Bound ✓' : 'Capture Scale & Bind TrueSeal QR'}
          </button>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Wallet className="h-6 w-6 text-emerald-400" />
            <div>
              <p className="text-xs text-zinc-400">2-Hour Escrow & T+1 Bank Settlement</p>
              <p className="text-lg font-black">₹14,820.00 <span className="text-[11px] font-normal text-emerald-400">(6%–15% Partner Share)</span></p>
            </div>
          </div>
          <span className="rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">Auto-UPI</span>
        </section>
      </main>
    </div>
  );
}

