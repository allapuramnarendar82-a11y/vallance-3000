'use client';

import { useEffect, useRef } from 'react';

export function useTiltDrop(active: boolean, onTiltDrop: () => void) {
  const triggered = useRef(false);

  useEffect(() => {
    if (!active) {
      triggered.current = false;
      return;
    }

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (triggered.current || e.beta === null || e.gamma === null) return;
      if (e.beta > 62 || e.gamma > 28) {
        triggered.current = true;
        onTiltDrop();
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [active, onTiltDrop]);
}

