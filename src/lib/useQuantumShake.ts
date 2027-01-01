'use client';

import { useEffect, useRef } from 'react';

export function useQuantumShake(onShake: () => void, threshold = 19) {
  const lastTrigger = useRef(0);

  useEffect(() => {
    const handleMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
      const totalForce = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      const now = Date.now();
      if (totalForce > threshold && now - lastTrigger.current > 1500) {
        lastTrigger.current = now;
        onShake();
      }
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [onShake, threshold]);
}
