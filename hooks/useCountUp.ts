"use client";

import { animate, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export function useCountUp(target: number, duration = 1.2) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    mv.set(0);
    setDisplay(0);
    const unsub = mv.on("change", (v) => setDisplay(Math.round(v)));
    const anim = animate(mv, target, { duration, ease: "easeOut" });
    return () => {
      anim.stop();
      unsub();
    };
  }, [target, duration, mv]);

  return display;
}
