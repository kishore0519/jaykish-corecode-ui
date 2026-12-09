import { useCallback, useRef } from 'react';
import { useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const springConfig = {
  stiffness: 105,
  damping: 19,
  mass: 1.15,
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const MAX_SWING = 62;

function useIdCardMotion(cardRef) {
  const reducedMotion = useReducedMotion();
  const dragState = useRef(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const swingTarget = useMotionValue(0);

  // Z rotation makes the badge swing around its top suspension point.
  const swing = useSpring(swingTarget, springConfig);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [17, -17]), springConfig);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), springConfig);
  const shineX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], ['0%', '100%']),
    springConfig,
  );
  const shineY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], ['0%', '100%']),
    springConfig,
  );

  const handlePointerMove = useCallback(
    (event) => {
      const bounds = cardRef.current?.getBoundingClientRect();
      if (!bounds) return;

      if (dragState.current) {
        const deltaX = event.clientX - dragState.current.startX;
        const deltaY = event.clientY - dragState.current.startY;

        // Pulling the lower edge creates a larger pendulum swing at the top pivot.
        const nextSwing = dragState.current.startSwing + deltaX * 0.48;
        swingTarget.set(clamp(nextSwing, -MAX_SWING, MAX_SWING));
        pointerX.set(clamp(deltaX / 180, -0.5, 0.5));
        pointerY.set(clamp(deltaY / 180, -0.5, 0.5));
        return;
      }

      if (event.pointerType !== 'mouse' || reducedMotion) return;

      const x = clamp((event.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
      const y = clamp((event.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);

      // Cursor position controls a broad left/right swing, not just a tiny card tilt.
      swingTarget.set(x * MAX_SWING * 2);
      pointerX.set(x);
      pointerY.set(y);
    },
    [cardRef, pointerX, pointerY, reducedMotion, swingTarget],
  );

  const handlePointerDown = useCallback(
    (event) => {
      if (reducedMotion || !event.isPrimary) return;

      event.currentTarget.setPointerCapture(event.pointerId);
      dragState.current = {
        startX: event.clientX,
        startY: event.clientY,
        startSwing: swingTarget.get(),
      };
    },
    [reducedMotion, swingTarget],
  );

  const handlePointerUp = useCallback(
    (event) => {
      if (!dragState.current) return;

      dragState.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      swingTarget.set(0);
      pointerX.set(0);
      pointerY.set(0);
    },
    [pointerX, pointerY, swingTarget],
  );

  const handlePointerLeave = useCallback(() => {
    if (dragState.current) return;
    swingTarget.set(0);
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY, swingTarget]);

  return {
    reducedMotion,
    swing: reducedMotion ? 0 : swing,
    rotateX: reducedMotion ? 0 : rotateX,
    rotateY: reducedMotion ? 0 : rotateY,
    shineX,
    shineY,
    handlers: {
      onPointerMove: handlePointerMove,
      onPointerDown: handlePointerDown,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onPointerLeave: handlePointerLeave,
    },
  };
}

export default useIdCardMotion;
