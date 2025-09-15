"use client";

import { useSpring, animated, config } from "@react-spring/web";
import { useState, useCallback, useMemo } from "react";

export default function MovingTextBanner() {
  const [isPaused, setIsPaused] = useState(false);

  // Memoized text content for performance
  const textContent = useMemo(
    () => ({
      text1: "Enjoy a 10% Discount on Purchases of ₹2999 and Above.",
      text2: "50% off using this code 3nxjdn",
    }),
    []
  );

  // Optimized animation configuration
  const animationConfig = useMemo(
    () => ({
      from: { x: 100 },
      to: { x: -100 },
      config: {
        ...config.fast,
        duration: 8000,
        tension: 120,
        friction: 14,
      },
      loop: true,
      pause: isPaused,
    }),
    [isPaused]
  );

  // Smooth continuous animation with React Spring
  const { x } = useSpring(animationConfig);

  // Optimized event handlers with useCallback
  const handleMouseEnter = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsPaused(false);
  }, []);

  // Decorative shapes animations
  const shape1Animation = useSpring({
    from: { rotate: 0 },
    to: { rotate: 360 },
    loop: true,
    config: { duration: 10000, tension: 100, friction: 20 },
  });

  const shape2Animation = useSpring({
    from: { rotate: 360 },
    to: { rotate: 0 },
    loop: true,
    config: { duration: 8000, tension: 120, friction: 18 },
  });

  return (
    <div
      className="relative overflow-hidden bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 py-4 group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="banner"
      aria-label="Promotional banner"
    >
      {/* Optimized Moving Text */}
      <animated.div
        className="whitespace-nowrap text-white text-base font-semibold select-none tracking-wide absolute top-1/2 transform -translate-y-1/2 flex items-center"
        style={{
          x: x.to((x) => `${x}%`),
          willChange: "transform",
        }}
        aria-live="polite"
      >
        <span>{textContent.text1}</span>
        <span className="mx-32" aria-hidden="true"></span>
        <span>{textContent.text2}</span>
      </animated.div>

      {/* Optimized Decorative Shapes */}
      <div className="absolute top-0 right-0 h-full flex items-center pointer-events-none">
        <animated.div
          className="w-16 h-16 bg-green-500 transform rotate-45 opacity-80 mr-4"
          style={shape1Animation}
          aria-hidden="true"
        />
        <animated.div
          className="w-12 h-12 bg-green-600 transform rotate-12 opacity-60 mr-8"
          style={shape2Animation}
          aria-hidden="true"
        />
      </div>

      {/* Optimized Hover Indicator */}
      <div
        className="absolute top-1/2 right-4 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      >
        <div className="w-2 h-2 bg-white/60 rounded-full"></div>
      </div>
    </div>
  );
}
