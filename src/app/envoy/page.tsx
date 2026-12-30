'use client';

import React, { useState, useEffect } from 'react';
import { Zap, ShieldAlert, Navigation, Video, Wallet, Award, CheckCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export default function VallanceEnvoy3000() {
  const [claimed, setClaimed] = useState(false);
  const [strikes, setStrikes] = useState(0);
  const [trips, setTrips] = useState(9);
  const [instantPaid, setInstantPaid] = useState(false);
  const [pulseTown, setPulseTown] = useState('Gajwel Central Mesh');
  const [pulsePay, setPulsePay] = useState(72);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const channel = supabase
      .channel('envoy-blind-pulses')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'live_orders' }, (payload) => {
        const order = payload.new as { town: string; envoy_apex_pay: number };
        setPulseTown(`${order.town} Priority Hub`);
        setPulsePay(Number(order.envoy_apex_pay) || 72);
        setClaimed(false);
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const completeDrop = () => {
    setTrips((t) => t + 1);
    setClaimed(false);
  };

  return (
    <div className="min-h-screen bg-[#020306] text-white pb-16">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020306]/85 px-4 py-3 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/50 bg-zinc-900 font-black text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)]">V</span>
            <div>
              <span className="text-xs font-black tracking-[0.22em] text-white block">VALLANCE ENVOY</span>
              <span className="text-[9px] font-bold text-amber-300">FLEET COMMAND 3000+</span>
            </div>
          </div>
          <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${strikes >= 2 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
            Strikes: {strikes}/3
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-5 space-y-5">
        <section className="rounded-3xl border border-amber-400/30 bg-white/[0.04] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Award className="h-6 w-6 text-amber-400" />
            <div>
              <p className="text-xs font-black text-amber-300">10-TRIP STREAK GOLD TRACKER</p>
              <p className="text-[11px] text-zinc-300">{trips}/10 Unbroken Trips • {trips >= 10 ? '+₹40 Streak Gold Unlocked!' : '1 more trip for +₹40 Apex Streak'}</p>
            </div>
          </div>
          <span className="text-sm font-black text-emerald-400">{trips >= 10 ? '+₹40 ✓' : '90%'}</span>
        </section>

        {strikes >= 3 ? (
          <div className="rounded-3xl border border-rose-500/50 bg-rose-950/30 p-6 text-center space-y-2">
            <ShieldAlert className="h-8 w-8 text-rose-400 mx-auto" />
            <p className="text-sm font-black text-rose-300">ACCOUNT FROZEN UNTIL 06:00 AM TOMORROW</p>
            <p className="text-xs text-zinc-300">3/3 Daily Pulse Rejections reached. Zero cherry-picking policy active.</p>
            <button onClick={() => setStrikes(0)} className="mt-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-bold">Reset Demo</button>
          </div>
        ) : !claimed ? (
          <section className="rounded-3xl border border-emerald-400/50 bg-gradient-to-b from-emerald-950/40 to-black p-6 text-center space-y-4 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
            <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-emerald-300 animate-pulse">
              ⚡ BLIND-PULSE DISPATCH • 12S WINDOW
            </span>
            <h2 className="text-xl font-black">{pulseTown}</h2>
            <p className="text-xs text-zinc-400">Load Class: <strong className="text-white">AERO-BIKE CRYO-VAULT</strong> • Distance & Stops unlock on claim</p>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setClaimed(true)} className="flex items-center gap-1.5 rounded-2xl bg-emerald-500 px-6 py-3 text-xs font-black text-zinc-950 shadow-lg shadow-emerald-500/30">
                <Zap className="h-4 w-4" /> Claim Pulse
              </button>
              <button onClick={() => setStrikes((s) => s + 1)} className="rounded-2xl border border-rose-500/40 bg-rose-500/15 px-4 py-3 text-xs font-bold text-rose-300">
                Reject (+1 Strike)
              </button>
            </div>
          </section>
        ) : (
          <section className="rounded-3xl border border-cyan-400/40 bg-zinc-950 p-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black text-emerald-400">UNLOCKED: 3 HUBS • APEX PAY: ₹{pulsePay}</span>
              <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">Return-Chain Locked</span>
            </div>
            <p className="text-xs text-zinc-300">1. Fresh Meat Hub → 2. Harvest Bandi (Assist Photo) → 3. Kirana → Customer Beacon</p>
            <div className="grid grid-cols-2 gap-2.5">
              <button className="flex items-center justify-center gap-1.5 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 py-3 text-xs font-bold text-cyan-300">
                <Video className="h-4 w-4" /> Doorstep Beacon
              </button>
              <button onClick={completeDrop} className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 py-3 text-xs font-black text-zinc-950">
                <Navigation className="h-4 w-4" /> Complete Drop (+₹{pulsePay})
              </button>
            </div>
          </section>
        )}

        <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Wallet className="h-6 w-6 text-emerald-400" />
            <div>
              <p className="text-xs text-zinc-400">Available Apex Earnings</p>
              <p className="text-xl font-black">₹{trips * 42 + (trips >= 10 ? 40 : 0)}.00</p>
            </div>
          </div>
          <button onClick={() => setInstantPaid(true)} className="flex items-center gap-1.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-2.5 text-xs font-black text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> {instantPaid ? 'Sent via UPI ✓' : '10-Min Instant UPI'}
          </button>
        </section>
      </main>
    </div>
  );
}
