"use client";

import Image from "next/image";
import {
  useCallback,
  useMemo,
  memo,
  forwardRef,
  useRef,
  useEffect,
} from "react";
import { useSpring, animated } from "@react-spring/web";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import {
  MovingTextBanner,
  BANNER_CONSTANTS,
  getBandhaniButtonAnimation,
} from "@/components/UnifiedBanner";

// Pre-computed styles for maximum performance
const BANNER_STYLES = {
  section: "relative overflow-hidden hidden md:block",
  mainBanner: "relative flex items-center",
  shopNowContainer: "absolute bottom-16 right-16",
  shopNowButton: "flex items-center gap-4",
  shopNowButtonStyle:
    "!bg-white !text-black hover:!bg-gray-100 !px-12 !py-4 !text-xl !font-black !rounded-none !border-white !shadow-lg hover:!scale-105 !transform !min-w-[300px]",
  animatedShape: "w-6 h-6 bg-white opacity-80",
  bannerImage: "absolute inset-0",
  image: "w-full h-full object-cover object-top",
};

// Pre-computed content for better performance
const BANNER_CONTENT = {
  title: "Bandhani",
  subtitle: [
    "EXPERIENCE THE LUXURY OF OUR HERITAGE",
    "BANDHANI SAREES, WHERE EVERY KNOT TELLS A",
    "STORY OF TRADITION AND CRAFTSMANSHIP",
  ],
  buttonText: "SHOP NOW",
  image: {
    src: "/Banner15.jpg",
    alt: "Bandhani Saree Collection",
  },
};

// Pre-computed inline styles for maximum performance
const INLINE_STYLES = {
  banner: { minHeight: "600px" },
  container: { height: "80vh" },
  button: { fontWeight: "600" },
  shape: { willChange: "transform" },
  text: { willChange: "transform" },
};

// Pre-computed animation configurations for maximum performance
const ANIMATION_CONFIGS = {
  shape: getBandhaniButtonAnimation(),
};

// Pre-computed event handlers for maximum performance
const DEFAULT_HANDLERS = {
  onShopNow: () => {},
};

// Highly optimized memoized components
const BannerImage = memo(() => (
  <div className={BANNER_STYLES.bannerImage}>
    <Image
      src={BANNER_CONTENT.image.src}
      alt={BANNER_CONTENT.image.alt}
      fill
      className={BANNER_STYLES.image}
      loading="lazy"
      decoding="async"
      fetchPriority="high"
      style={INLINE_STYLES.text}
    />
  </div>
));

const TextOverlay = memo(({ shapeAnimation2 }) => (
  <div className="w-full h-full flex flex-col justify-center items-center">
    {/* Text Content - Centered */}
    <div className="w-full flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-8">
        {BANNER_CONTENT.title}
      </h1>
      <div className="space-y-2 text-lg lg:text-xl font-medium text-white text-center">
        {BANNER_CONTENT.subtitle.map((text, index) => (
          <p key={index} className="text-center">
            {text}
          </p>
        ))}
      </div>
    </div>

    {/* Button - Right Corner Bottom */}
    <ShopNowButton shapeAnimation2={shapeAnimation2} />
  </div>
));

const ShopNowButton = memo(({ shapeAnimation2 }) => {
  const router = useRouter();

  // Memoized event handler for better performance
  const handleShopNow = useCallback(() => {
    router.push("/products");
  }, [router]);

  // Pre-computed style object for maximum performance
  const shapeStyle = useMemo(
    () => ({
      ...shapeAnimation2,
      ...INLINE_STYLES.shape,
    }),
    [shapeAnimation2]
  );

  // Pre-computed button style for maximum performance
  const buttonStyle = useMemo(
    () => ({
      ...INLINE_STYLES.button,
    }),
    []
  );

  return (
    <div className={BANNER_STYLES.shopNowContainer}>
      <div className={BANNER_STYLES.shopNowButton}>
        <animated.div
          className={BANNER_STYLES.animatedShape}
          style={shapeStyle}
        />
        <Button
          onClick={handleShopNow}
          variant="outline"
          className={BANNER_STYLES.shopNowButtonStyle}
          style={buttonStyle}
        >
          {BANNER_CONTENT.buttonText}
        </Button>
      </div>
    </div>
  );
});

// Highly optimized main component with forwardRef
const BandhaniBanner = memo(
  forwardRef((props, ref) => {
    // Pre-computed animation configuration for maximum performance
    const shapeAnimation2 = useMemo(() => getBandhaniButtonAnimation(), []);

    // Optimized spring animation for better performance
    const shape2Spring = useSpring(shapeAnimation2);

    // Pre-computed style objects for maximum performance
    const bannerStyle = useMemo(() => INLINE_STYLES.banner, []);
    const containerStyle = useMemo(() => INLINE_STYLES.container, []);

    // Pre-computed container classes for maximum performance
    const containerClasses = useMemo(
      () =>
        "relative z-10 w-full flex flex-col justify-center items-center text-center",
      []
    );

    return (
      <section ref={ref} className={BANNER_STYLES.section} {...props}>
        {/* Top Promotional Bar with Moving Text - Using UnifiedBanner */}
        <MovingTextBanner />

        {/* Main Banner */}
        <div className={BANNER_STYLES.mainBanner} style={bannerStyle}>
          <BannerImage />
          <div className={containerClasses} style={containerStyle}>
            <TextOverlay shapeAnimation2={shape2Spring} />
          </div>
        </div>
      </section>
    );
  })
);

// Add display names for debugging
BannerImage.displayName = "BannerImage";
TextOverlay.displayName = "TextOverlay";
ShopNowButton.displayName = "ShopNowButton";
BandhaniBanner.displayName = "BandhaniBanner";

export default BandhaniBanner;
