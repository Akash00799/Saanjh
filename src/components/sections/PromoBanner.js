"use client";

import { useSpring, animated, config } from "@react-spring/web";
import { useState, useCallback, useMemo } from "react";

const TEXT_CONTENT = {
  text1: "Book an appointment for Virtual Discussion",
  text2: "Get personalized styling advice and exclusive access",
};

export default function PromoBanner() {
  const [isPaused, setIsPaused] = useState(false);

  // Optimized animation configuration
  const animationConfig = useMemo(
    () => ({
      from: { x: 100 },
      to: { x: -100 },
      config: { ...config.slow, duration: 12000, tension: 100, friction: 16 },
      loop: true,
      pause: isPaused,
    }),
    [isPaused]
  );

  // Smooth continuous animation
  const { x } = useSpring(animationConfig);

  // Optimized event handlers
  const handleMouseEnter = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsPaused(false);
  }, []);

  // Single decorative animation
  const shapeAnimation = useSpring(
    useMemo(
      () => ({
        from: { rotate: 0 },
        to: { rotate: 360 },
        loop: true,
        config: { duration: 15000, tension: 80, friction: 25 },
      }),
      []
    )
  );

  return (
    <section
      className="bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300 py-16 relative overflow-hidden group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="banner"
      aria-label="Promotional banner"
    >
      <div className="max-w-6xl mx-auto px-4 text-center relative">
        {/* Moving Text */}
        <animated.div
          className="whitespace-nowrap text-slate-800 text-3xl lg:text-4xl font-bold select-none tracking-wide absolute top-1/2 transform -translate-y-1/2 flex items-center"
          style={{ x: x.to((x) => `${x}%`), willChange: "transform" }}
          aria-live="polite"
        >
          <span>{TEXT_CONTENT.text1}</span>
          <span className="mx-32" aria-hidden="true" />
          <span>{TEXT_CONTENT.text2}</span>
        </animated.div>

        {/* Optimized Decorative Elements */}
        <animated.div
          className="absolute top-4 left-4 w-8 h-8 bg-amber-300 rounded-full opacity-30"
          style={shapeAnimation}
          aria-hidden="true"
        />
        <div className="absolute bottom-4 right-4 w-6 h-6 bg-amber-400 rounded-full opacity-40" />
        <div className="absolute top-1/2 left-8 w-4 h-4 bg-slate-400 rounded-full opacity-20" />

        {/* Hover Indicator */}
        <div
          className="absolute top-1/2 right-4 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        >
          <div className="w-2 h-2 bg-slate-600/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
