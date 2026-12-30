'use client';

import React from 'react';
import { Zap, Video, CheckCircle2, Truck, Package, Lock, Sparkles } from 'lucide-react';

interface DockProps {
  total: number;
  deliveryFee: number;
  maxDist: number;
  itemCount: number;
  beaconOpen: boolean;
  dispatched: boolean;
  onToggleBeacon: () => void;
  onDispatch: () => void;
}

export function QuantumCheckoutDock(p: DockProps) {
  return (
    <>
      <section className="rounded-3xl border border-violet-400/30 bg-gradient-to-r from-violet-950/35 via-[#0A0D1C] to-cyan-950/30 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black tracking-[0.22em] text-violet-300 uppercase">Heavy Fleet Expansion</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-black text-amber-300">
            <Lock className="h-3 w-3" /> COMING SOON
          </span>
        </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl border border-white/10 bg-black/50 p-3.5 flex items-center gap-3">
            <Truck className="h-6 w-6 text-cyan-300 shrink-0" />
            <div><p className="font-bold text-white">Electro-Van Fleet</p><p className="text-[11px] text-slate-400">Fridges, ACs, Washing Machines & Sofas</p></div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/50 p-3.5 flex items-center gap-3">
            <Package className="h-6 w-6 text-violet-300 shrink-0" />
            <div><p className="font-bold text-white">Titan Freight Trucks</p><p className="text-[11px] text-slate-400">B2B Commercial & Intercity Cargo</p></div>
          </div>
        </div>
      </section>

      {p.beaconOpen && (
        <div className="rounded-3xl border border-cyan-400/50 bg-cyan-950/40 p-4 text-xs text-cyan-200 flex justify-between items-center">
          <span>Last-10-Meter Live Camera Beacon Active (Zero Phone Exposure)</span>
          <button onClick={p.onToggleBeacon} className="underline font-bold">Close</button>
        </div>
      )}

      <div className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-4xl rounded-3xl border border-cyan-400/45 bg-[#070916]/95 p-4 backdrop-blur-3xl flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5" />
            {p.deliveryFee === 0 ? 'VALLANCE VIP PASS — FREE DELIVERY!' : `Delivery: ₹${p.deliveryFee} (${p.maxDist} km)`}
          </p>
          <p className="text-xl font-black text-white">₹{p.total.toLocaleString()} ({p.itemCount} items)</p>
        </div>
        <div className="flex gap-2">
          <button onClick={p.onToggleBeacon} className="flex items-center gap-1 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-3 text-xs font-bold text-cyan-200">
            <Video className="h-4 w-4" /> Beacon
          </button>
          <button onClick={p.onDispatch} className="flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-400 px-5 py-3 text-xs font-black text-slate-950">
            {p.dispatched ? <><CheckCircle2 className="h-4 w-4" /> Dispatched!</> : <><Zap className="h-4 w-4" /> Dispatch</>}
          </button>
        </div>
      </div>
    </>
  );
}

