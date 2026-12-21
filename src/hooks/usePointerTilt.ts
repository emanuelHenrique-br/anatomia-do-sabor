import { useCallback, type PointerEvent } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export function usePointerTilt(reduced: boolean) {
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const rotateX = useSpring(targetX, { stiffness: 140, damping: 26 });
  const rotateY = useSpring(targetY, { stiffness: 140, damping: 26 });

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const horizontal = Math.max(-1, Math.min(1, event.clientX / innerWidth * 2 - 1));
    const vertical = Math.max(-1, Math.min(1, event.clientY / (innerHeight * 0.9) * 2 - 1));
    targetX.set(-vertical * 1.5);
    targetY.set(horizontal * 2.5);
  }, [reduced, targetX, targetY]);

  const onPointerLeave = useCallback(() => {
    targetX.set(0);
    targetY.set(0);
  }, [targetX, targetY]);

  return { rotateX, rotateY, onPointerMove, onPointerLeave };
}
