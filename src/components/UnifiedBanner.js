"use client";

import { useSpring, animated, config } from "@react-spring/web";
import {
  useState,
  useCallback,
  useMemo,
  memo,
  forwardRef,
  useRef,
  useEffect,
} from "react";

// Pre-computed styles for maximum performance
const BANNER_STYLES = {
  moving:
    "relative overflow-hidden bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 py-4 group",
  promo:
    "bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300 py-16 relative overflow-hidden group",
  bandhani:
    "relative overflow-hidden bg-gradient-to-r from-amber-600 to-amber-700 py-6 group",
};

const TEXT_STYLES = {
  moving:
    "whitespace-nowrap text-white text-base font-semibold select-none tracking-wide absolute top-1/2 transform -translate-y-1/2 flex items-center",
  promo:
    "whitespace-nowrap text-slate-800 text-3xl lg:text-4xl font-bold select-none tracking-wide absolute top-1/2 transform -translate-y-1/2 flex items-center",
  bandhani:
    "whitespace-nowrap text-white text-sm font-medium select-none tracking-wide absolute top-1/2 transform -translate-y-1/2 flex items-center",
};

const ANIMATION_CONFIGS = {
  moving: {
    from: { x: 100 },
    to: { x: -100 },
    config: {
      ...config.fast,
      duration: 8000,
      tension: 120,
      friction: 14,
    },
    loop: true,
  },
  promo: {
    from: { x: 100 },
    to: { x: -100 },
    config: { ...config.slow, duration: 12000, tension: 100, friction: 16 },
    loop: true,
  },
  bandhani: {
    from: { x: 100 },
    to: { x: -100 },
    config: {
      ...config.slow,
      duration: 15000,
      tension: 100,
      friction: 16,
    },
    loop: true,
  },
};

// Pre-computed text content for better performance
const TEXT_CONTENT = {
  moving: {
    text1: "Enjoy a 10% Discount on Purchases of ₹2999 and Above.",
    text2: "50% off using this code 3nxjdn",
  },
  promo: {
    text1: "Book an appointment for Virtual Discussion",
    text2: "Get personalized styling advice and exclusive access",
  },
  bandhani: {
    text1:
      "FREE SHIPPING ON LATEST PRODUCTS • OFFER AVAILABLE TILL DATE • GET 10% DISCOUNT ON SHOPPING 2999/-",
    text2: "",
  },
};

// Pre-computed constants for better performance
const BANNER_CONSTANTS = {
  SHAPE_ANIMATION_DURATION_2: 18000,
  BANNER_HEIGHT: "min-h-[600px]",
  CONTAINER_HEIGHT: "h-[80vh]",
};

// Pre-computed shape animations for better performance
const SHAPE_ANIMATIONS = {
  moving: {
    shape1: {
      from: { rotate: 0 },
      to: { rotate: 360 },
      loop: true,
      config: { duration: 10000, tension: 100, friction: 20 },
    },
    shape2: {
      from: { rotate: 360 },
      to: { rotate: 0 },
      loop: true,
      config: { duration: 8000, tension: 120, friction: 18 },
    },
  },
  promo: {
    shape1: {
      from: { rotate: 0 },
      to: { rotate: 360 },
      loop: true,
      config: { duration: 15000, tension: 80, friction: 25 },
    },
  },
  bandhani: {
    shape1: {
      from: { rotate: 0 },
      to: { rotate: 360 },
      loop: true,
      config: { duration: 20000, tension: 80, friction: 25 },
    },
    shape2: {
      from: { rotate: 360 },
      to: { rotate: 0 },
      loop: true,
      config: { duration: 8000, tension: 120, friction: 18 },
    },
    buttonShape: {
      from: { rotate: 0 },
      to: { rotate: -360 },
      loop: true,
      config: {
        duration: BANNER_CONSTANTS.SHAPE_ANIMATION_DURATION_2,
        tension: 90,
        friction: 20,
      },
    },
  },
};

// Pre-computed animation configurations for maximum performance
const MOVING_ANIMATION_CONFIG = {
  ...ANIMATION_CONFIGS.moving,
};

const PROMO_ANIMATION_CONFIG = {
  ...ANIMATION_CONFIGS.promo,
};

const BANDHANI_ANIMATION_CONFIG = {
  ...ANIMATION_CONFIGS.bandhani,
};

// Pre-computed shape animations for maximum performance
const MOVING_SHAPE_1 = SHAPE_ANIMATIONS.moving.shape1;
const MOVING_SHAPE_2 = SHAPE_ANIMATIONS.moving.shape2;
const PROMO_SHAPE_1 = SHAPE_ANIMATIONS.promo.shape1;
const BANDHANI_SHAPE_1 = SHAPE_ANIMATIONS.bandhani.shape1;
const BANDHANI_SHAPE_2 = SHAPE_ANIMATIONS.bandhani.shape2;
const BANDHANI_BUTTON_SHAPE = SHAPE_ANIMATIONS.bandhani.buttonShape;

// Pre-computed inline styles for maximum performance
const INLINE_STYLES = {
  movingText: { willChange: "transform" },
  promoText: { willChange: "transform" },
  bandhaniText: { willChange: "transform" },
  shape: { willChange: "transform" },
};

// Pre-computed event handlers for maximum performance
const DEFAULT_MOUSE_HANDLERS = {
  onMouseEnter: () => {},
  onMouseLeave: () => {},
};

// Highly optimized MovingTextBanner component
const MovingTextBanner = memo(
  forwardRef(({ text1, text2, onMouseEnter, onMouseLeave, ...props }, ref) => {
    const [isPaused, setIsPaused] = useState(false);

    // Pre-computed animation configuration for maximum performance
    const animationConfig = useMemo(
      () => ({
        ...MOVING_ANIMATION_CONFIG,
        pause: isPaused,
      }),
      [isPaused]
    );

    // Pre-computed text content for maximum performance
    const textContent = useMemo(
      () => ({
        text1: text1 || TEXT_CONTENT.moving.text1,
        text2: text2 || TEXT_CONTENT.moving.text2,
      }),
      [text1, text2]
    );

    // Optimized animation spring for better performance
    const { x } = useSpring(animationConfig);

    // Pre-computed shape animations for maximum performance
    const shape1Animation = useSpring(MOVING_SHAPE_1);
    const shape2Animation = useSpring(MOVING_SHAPE_2);

    // Optimized event handlers with useCallback
    const handleMouseEnter = useCallback(
      (e) => {
        setIsPaused(true);
        onMouseEnter?.(e);
      },
      [onMouseEnter]
    );

    const handleMouseLeave = useCallback(
      (e) => {
        setIsPaused(false);
        onMouseLeave?.(e);
      },
      [onMouseLeave]
    );

    // Pre-computed style object for maximum performance
    const textStyle = useMemo(
      () => ({
        x: x.to((x) => `${x}%`),
        ...INLINE_STYLES.movingText,
      }),
      [x]
    );

    return (
      <div
        ref={ref}
        className={BANNER_STYLES.moving}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="banner"
        aria-label="Promotional banner"
        {...props}
      >
        {/* Optimized Moving Text */}
        <animated.div
          className={TEXT_STYLES.moving}
          style={textStyle}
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
            style={{ ...shape1Animation, ...INLINE_STYLES.shape }}
            aria-hidden="true"
          />
          <animated.div
            className="w-12 h-12 bg-green-600 transform rotate-12 opacity-60 mr-8"
            style={{ ...shape2Animation, ...INLINE_STYLES.shape }}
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
  })
);

MovingTextBanner.displayName = "MovingTextBanner";

// Highly optimized PromoBanner component
const PromoBanner = memo(
  forwardRef(({ onMouseEnter, onMouseLeave, ...props }, ref) => {
    const [isPaused, setIsPaused] = useState(false);

    // Pre-computed animation configuration for maximum performance
    const animationConfig = useMemo(
      () => ({
        ...PROMO_ANIMATION_CONFIG,
        pause: isPaused,
      }),
      [isPaused]
    );

    // Pre-computed text content for maximum performance
    const textContent = useMemo(() => TEXT_CONTENT.promo, []);

    // Optimized animation spring for better performance
    const { x } = useSpring(animationConfig);

    // Pre-computed shape animation for maximum performance
    const shapeAnimation = useSpring(PROMO_SHAPE_1);

    // Optimized event handlers with useCallback
    const handleMouseEnter = useCallback(
      (e) => {
        setIsPaused(true);
        onMouseEnter?.(e);
      },
      [onMouseEnter]
    );

    const handleMouseLeave = useCallback(
      (e) => {
        setIsPaused(false);
        onMouseLeave?.(e);
      },
      [onMouseLeave]
    );

    // Pre-computed style object for maximum performance
    const textStyle = useMemo(
      () => ({
        x: x.to((x) => `${x}%`),
        ...INLINE_STYLES.promoText,
      }),
      [x]
    );

    return (
      <section
        ref={ref}
        className={BANNER_STYLES.promo}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="banner"
        aria-label="Promotional banner"
        {...props}
      >
        <div className="max-w-6xl mx-auto px-4 text-center relative">
          {/* Moving Text */}
          <animated.div
            className={TEXT_STYLES.promo}
            style={textStyle}
            aria-live="polite"
          >
            <span>{textContent.text1}</span>
            <span className="mx-32" aria-hidden="true" />
            <span>{textContent.text2}</span>
          </animated.div>

          {/* Optimized Decorative Elements */}
          <animated.div
            className="absolute top-4 left-4 w-8 h-8 bg-amber-300 rounded-full opacity-30"
            style={{ ...shapeAnimation, ...INLINE_STYLES.shape }}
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
  })
);

PromoBanner.displayName = "PromoBanner";

// Highly optimized BandhaniBanner component
const BandhaniBanner = memo(
  forwardRef(({ text1, text2, onMouseEnter, onMouseLeave, ...props }, ref) => {
    const [isPaused, setIsPaused] = useState(false);

    // Pre-computed animation configuration for maximum performance
    const animationConfig = useMemo(
      () => ({
        ...BANDHANI_ANIMATION_CONFIG,
        pause: isPaused,
      }),
      [isPaused]
    );

    // Pre-computed text content for maximum performance
    const textContent = useMemo(
      () => ({
        text1: text1 || TEXT_CONTENT.bandhani.text1,
        text2: text2 || TEXT_CONTENT.bandhani.text2,
      }),
      [text1, text2]
    );

    // Optimized animation spring for better performance
    const { x } = useSpring(animationConfig);

    // Pre-computed shape animations for maximum performance
    const shape1Animation = useSpring(BANDHANI_SHAPE_1);
    const shape2Animation = useSpring(BANDHANI_SHAPE_2);

    // Optimized event handlers with useCallback
    const handleMouseEnter = useCallback(
      (e) => {
        setIsPaused(true);
        onMouseEnter?.(e);
      },
      [onMouseEnter]
    );

    const handleMouseLeave = useCallback(
      (e) => {
        setIsPaused(false);
        onMouseLeave?.(e);
      },
      [onMouseLeave]
    );

    // Pre-computed style object for maximum performance
    const textStyle = useMemo(
      () => ({
        x: x.to((x) => `${x}%`),
        ...INLINE_STYLES.bandhaniText,
      }),
      [x]
    );

    return (
      <div
        ref={ref}
        className={BANNER_STYLES.bandhani}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="banner"
        aria-label="Promotional banner"
        {...props}
      >
        {/* Optimized Moving Text */}
        <animated.div
          className={TEXT_STYLES.bandhani}
          style={textStyle}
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
            style={{ ...shape1Animation, ...INLINE_STYLES.shape }}
            aria-hidden="true"
          />
          <animated.div
            className="w-12 h-12 bg-green-600 transform rotate-12 opacity-60 mr-8"
            style={{ ...shape2Animation, ...INLINE_STYLES.shape }}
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
  })
);

BandhaniBanner.displayName = "BandhaniBanner";

// Highly optimized UnifiedBanner component
const UnifiedBanner = memo(
  forwardRef(({ type = "moving", ...props }, ref) => {
    // Use component composition for better performance
    if (type === "moving") {
      return <MovingTextBanner ref={ref} {...props} />;
    }
    if (type === "promo") {
      return <PromoBanner ref={ref} {...props} />;
    }
    if (type === "bandhani") {
      return <BandhaniBanner ref={ref} {...props} />;
    }

    return <MovingTextBanner ref={ref} {...props} />;
  })
);

UnifiedBanner.displayName = "UnifiedBanner";

// Pre-computed utility functions for maximum performance
const getBandhaniButtonAnimation = () => BANDHANI_BUTTON_SHAPE;

export default UnifiedBanner;
export {
  MovingTextBanner,
  PromoBanner,
  BandhaniBanner,
  BANNER_CONSTANTS,
  getBandhaniButtonAnimation,
};
