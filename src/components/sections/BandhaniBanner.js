"use client";

import { useState, useCallback, useMemo, memo } from "react";
import { useSpring, animated, config } from "@react-spring/web";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";

// Constants - extracted for better performance
const TEXT_CONTENT =
  "FREE SHIPPING ON LATEST PRODUCTS • OFFER AVAILABLE TILL DATE • GET 10% DISCOUNT ON SHOPPING 2999/-";
const ANIMATION_DURATION = 15000;
const SHAPE_ANIMATION_DURATION_1 = 20000;
const SHAPE_ANIMATION_DURATION_2 = 18000;
const BANNER_HEIGHT = "min-h-[600px]";
const CONTAINER_HEIGHT = "h-[80vh]";

// Memoized animated components for better performance
const AnimatedText = memo(({ text, x }) => (
  <animated.div
    className="whitespace-nowrap text-white text-sm font-medium select-none tracking-wide absolute top-1/2 transform -translate-y-1/2 flex items-center"
    style={{ x: x.to((x) => `${x}%`), willChange: "transform" }}
    aria-live="polite"
  >
    <span>{text}</span>
    <span className="mx-32" aria-hidden="true" />
    <span>{text}</span>
  </animated.div>
));

const AnimatedShapes = memo(({ animation }) => (
  <animated.div
    className="absolute top-0 right-0 h-full flex items-center"
    style={animation}
  >
    <div className="w-16 h-16 bg-green-500 transform rotate-45 opacity-80 mr-4" />
    <div className="w-12 h-12 bg-green-600 transform rotate-12 opacity-60 mr-8" />
  </animated.div>
));

const HoverIndicator = memo(() => (
  <div
    className="absolute top-1/2 right-4 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    aria-hidden="true"
  >
    <div className="w-2 h-2 bg-white/60 rounded-full" />
  </div>
));

const BannerImage = memo(() => (
  <div className="absolute inset-0">
    <img
      src="/Banner15.jpg"
      alt="Bandhani Saree Collection"
      className="w-full h-full object-cover"
      loading="lazy"
    />
  </div>
));

const TextOverlay = memo(({ shapeAnimation2 }) => (
  <div className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center">
    <div className="space-y-8 text-white max-w-4xl mx-auto px-4">
      <h1 className="text-5xl lg:text-7xl font-serif font-bold">Bandhani</h1>
      <div className="space-y-2 text-lg lg:text-xl font-medium">
        <p>EXPERIENCE THE LUXURY OF OUR HERITAGE</p>
        <p>BANDHANI SAREES, WHERE EVERY KNOT TELLS A</p>
        <p>STORY OF TRADITION AND CRAFTSMANSHIP</p>
      </div>
    </div>

    <ShopNowButton shapeAnimation2={shapeAnimation2} />
  </div>
));

const ShopNowButton = memo(({ shapeAnimation2 }) => {
  const router = useRouter();

  const handleShopNow = useCallback(() => {
    router.push("/products");
  }, [router]);

  return (
    <div className="absolute bottom-16 right-16">
      <div className="flex items-center gap-4">
        <animated.div
          className="w-6 h-6 bg-white opacity-80"
          style={shapeAnimation2}
        />
        <Button
          onClick={handleShopNow}
          className="bg-white text-gray-800 hover:bg-gray-100 px-12 py-4 text-xl font-black rounded-none transition-all duration-300 shadow-lg hover:scale-105 transform min-w-[300px]"
          style={{ fontWeight: "600" }}
        >
          SHOP NOW
        </Button>
      </div>
    </div>
  );
});

// Main optimized component
function BandhaniBanner() {
  const [isPaused, setIsPaused] = useState(false);

  // Memoized animation configurations
  const animationConfig = useMemo(
    () => ({
      from: { x: 100 },
      to: { x: -100 },
      config: {
        ...config.slow,
        duration: ANIMATION_DURATION,
        tension: 100,
        friction: 16,
      },
      loop: true,
      pause: isPaused,
    }),
    [isPaused]
  );

  const shapeAnimation1 = useMemo(
    () => ({
      from: { rotate: 0 },
      to: { rotate: 360 },
      loop: true,
      config: {
        duration: SHAPE_ANIMATION_DURATION_1,
        tension: 80,
        friction: 25,
      },
    }),
    []
  );

  const shapeAnimation2 = useMemo(
    () => ({
      from: { rotate: 0 },
      to: { rotate: -360 },
      loop: true,
      config: {
        duration: SHAPE_ANIMATION_DURATION_2,
        tension: 90,
        friction: 20,
      },
    }),
    []
  );

  // Memoized spring animations
  const { x } = useSpring(animationConfig);
  const shape1Spring = useSpring(shapeAnimation1);
  const shape2Spring = useSpring(shapeAnimation2);

  // Optimized event handlers
  const handleMouseEnter = useCallback(() => setIsPaused(true), []);
  const handleMouseLeave = useCallback(() => setIsPaused(false), []);

  // Memoized styles
  const bannerStyle = useMemo(() => ({ minHeight: "600px" }), []);
  const containerStyle = useMemo(() => ({ height: "80vh" }), []);

  return (
    <section className="relative overflow-hidden hidden md:block">
      {/* Top Promotional Bar with Moving Text */}
      <div
        className="relative overflow-hidden bg-gradient-to-r from-amber-600 to-amber-700 py-6 group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="banner"
        aria-label="Promotional banner"
      >
        <AnimatedText text={TEXT_CONTENT} x={x} />
        <AnimatedShapes animation={shape1Spring} />
        <HoverIndicator />
      </div>

      {/* Main Banner */}
      <div className="relative flex items-center" style={bannerStyle}>
        <BannerImage />
        <div
          className="relative z-10 w-full flex flex-col justify-center items-center text-center"
          style={containerStyle}
        >
          <TextOverlay shapeAnimation2={shape2Spring} />
        </div>
      </div>
    </section>
  );
}

// Add display names for debugging
AnimatedText.displayName = "AnimatedText";
AnimatedShapes.displayName = "AnimatedShapes";
HoverIndicator.displayName = "HoverIndicator";
BannerImage.displayName = "BannerImage";
TextOverlay.displayName = "TextOverlay";
ShopNowButton.displayName = "ShopNowButton";

export default memo(BandhaniBanner);
