"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CursorGlow() {
  const [isTouch, setIsTouch] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || 'ontouchstart' in window;
    setIsTouch(isTouchDevice);

    if (isTouchDevice || shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (isTouch || shouldReduceMotion) return null;

  return (
    <motion.div
      style={{
        x: smoothX,
        y: smoothY,
        position: 'fixed',
        top: -150,
        left: -150,
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(74, 227, 192, 0.08) 0%, rgba(74, 227, 192, 0) 70%)',
        pointerEvents: 'none',
        zIndex: 40,
        willChange: 'transform'
      }}
    />
  );
}
