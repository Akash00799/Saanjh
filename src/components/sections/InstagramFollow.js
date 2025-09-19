"use client";

import { useState, memo, useCallback, useMemo, useEffect } from "react";
import Image from "next/image";

// Pre-computed constants for maximum performance
const CONSTANTS = {
  INSTAGRAM_API: {
    BASE_URL: "https://graph.instagram.com",
    FIELDS: "id,media_type,media_url,thumbnail_url,permalink,caption,timestamp",
    LIMIT: 20,
    TIMEOUT: 10000,
  },
  DEFAULT_INSTAGRAM_ID: "your_instagram_id", // Replace with your actual Instagram ID
  FALLBACK_IMAGES: [
    "/fabric1.png",
    "/fabric2.jpg",
    "/fabric3.jpg",
    "/fabric4.jpg",
    "/fabric5.jpg",
    "/LC.jpg",
    "/CC.jpg",
  ],
  CAROUSEL_SETTINGS: {
    VISIBLE_ITEMS: 7,
    AUTO_SLIDE_INTERVAL: 5000,
    TOUCH_THRESHOLD: 50,
  },
  PERFORMANCE: {
    DEBOUNCE_DELAY: 300,
    THROTTLE_DELAY: 100,
    CACHE_DURATION: 300000, // 5 minutes
  },
};

// Pre-computed styles for maximum performance
const STYLES = {
  section: "py-16",
  sectionBg: "bg-[rgba(243,239,236,0.76)]",
  container: "max-w-7xl mx-auto px-4",
  header: "text-left mb-12",
  titleContainer: "flex items-center mb-4",
  accentLine: "w-1 h-8 bg-red-600 mr-4",
  title: "text-3xl lg:text-4xl font-bold text-gray-800",
  subtitle: "text-lg text-gray-600",
  carousel: "relative",
  arrow:
    "absolute top-1/2 transform -translate-y-1/2 w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-300 transition-colors z-10 hidden lg:flex",
  leftArrow: "-left-16",
  rightArrow: "-right-16",
  grid: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 overflow-hidden",
  card: "group relative aspect-square bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer",
  image:
    "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
  overlay:
    "absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center",
  icon: "w-8 h-8 text-white",
  info: "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
  titleText: "text-white text-sm font-semibold truncate",
  descText: "text-gray-200 text-xs truncate",
  loading: "flex items-center justify-center py-8",
  error: "text-center py-8 text-red-600",
  instagramLink: "text-blue-600 hover:text-blue-800 underline",
};

// Pre-computed utility functions for maximum performance
const UTILS = {
  // Cache for API responses
  cache: new Map(),

  // Instagram API utilities with caching and timeout
  fetchInstagramPosts: async (instagramId, accessToken) => {
    const cacheKey = `instagram_${instagramId}`;
    const cached = UTILS.cache.get(cacheKey);

    // Return cached data if still valid
    if (
      cached &&
      Date.now() - cached.timestamp < CONSTANTS.PERFORMANCE.CACHE_DURATION
    ) {
      return cached.data;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        CONSTANTS.INSTAGRAM_API.TIMEOUT
      );

      const url = `${CONSTANTS.INSTAGRAM_API.BASE_URL}/${instagramId}/media?fields=${CONSTANTS.INSTAGRAM_API.FIELDS}&limit=${CONSTANTS.INSTAGRAM_API.LIMIT}&access_token=${accessToken}`;

      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Instagram API error: ${response.status}`);
      }

      const data = await response.json();
      const posts = data.data || [];

      // Cache the response
      UTILS.cache.set(cacheKey, {
        data: posts,
        timestamp: Date.now(),
      });

      return posts;
    } catch (error) {
      if (error.name === "AbortError") {
        console.error("Instagram API request timed out");
      } else {
        console.error("Error fetching Instagram posts:", error);
      }
      return [];
    }
  },

  // Transform Instagram data to our format with optimization
  transformInstagramData: (instagramPosts) => {
    return instagramPosts.map((post, index) => {
      const caption = post.caption || "";
      const isVideo = post.media_type === "VIDEO";

      return {
        id: post.id,
        image: isVideo ? post.thumbnail_url : post.media_url,
        title:
          caption.length > 50
            ? caption.substring(0, 50) + "..."
            : `Post ${index + 1}`,
        desc:
          caption.length > 100
            ? caption.substring(0, 100) + "..."
            : "Check out our latest post!",
        permalink: post.permalink,
        timestamp: post.timestamp,
        mediaType: post.media_type,
        isVideo,
      };
    });
  },

  // Generate fallback posts with optimization
  generateFallbackPosts: () => {
    const now = new Date().toISOString();
    return CONSTANTS.FALLBACK_IMAGES.map((image, index) => ({
      id: `fallback-${index + 1}`,
      image,
      title: `Fashion Post ${index + 1}`,
      desc: "Follow us on Instagram for more amazing content!",
      permalink: `https://instagram.com/${CONSTANTS.DEFAULT_INSTAGRAM_ID}`,
      timestamp: now,
      mediaType: "IMAGE",
      isVideo: false,
    }));
  },

  // Get Instagram profile URL
  getInstagramProfileUrl: (instagramId) => {
    return `https://instagram.com/${instagramId}`;
  },

  // Debounce function for performance
  debounce: (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(null, args), delay);
    };
  },

  // Throttle function for performance
  throttle: (func, delay) => {
    let lastCall = 0;
    return (...args) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        return func.apply(null, args);
      }
    };
  },

  // Clear cache
  clearCache: () => {
    UTILS.cache.clear();
  },
};

// Pre-computed dummy posts for fallback
const DUMMY_POSTS = UTILS.generateFallbackPosts();

// Instagram icon SVG path
const INSTAGRAM_ICON =
  "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z";

// Highly optimized navigation arrow component
const NavArrow = memo(({ direction, onClick, disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`${STYLES.arrow} ${
      direction === "left" ? STYLES.leftArrow : STYLES.rightArrow
    } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    aria-label={`${direction} slide`}
  >
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={direction === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
      />
    </svg>
  </button>
));

// Highly optimized Instagram card component
const InstagramCard = memo(({ post, onPostClick }) => {
  // Pre-computed click handler for maximum performance
  const handleClick = useCallback(() => {
    if (post.permalink) {
      window.open(post.permalink, "_blank", "noopener,noreferrer");
    } else if (onPostClick) {
      onPostClick(post);
    }
  }, [post, onPostClick]);

  // Pre-computed image attributes for maximum performance
  const imageProps = useMemo(
    () => ({
      src: post.image,
      alt: post.title,
      className: STYLES.image,
      loading: "lazy",
      decoding: "async",
      fetchPriority: "low",
      onError: (e) => {
        e.target.src = CONSTANTS.FALLBACK_IMAGES[0];
      },
    }),
    [post.image, post.title]
  );

  // Pre-computed overlay content for maximum performance
  const overlayContent = useMemo(
    () => (
      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg
          className={STYLES.icon}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d={INSTAGRAM_ICON} />
        </svg>
      </div>
    ),
    []
  );

  return (
    <div
      className={STYLES.card}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`View Instagram post: ${post.title}`}
    >
      <div className="relative w-full h-full">
        <Image {...imageProps} fill className={STYLES.image} alt={imageProps.alt} />

        <div className={STYLES.overlay}>{overlayContent}</div>
      </div>

      <div className={STYLES.info}>
        <h3 className={STYLES.titleText}>{post.title}</h3>
        <p className={STYLES.descText}>{post.desc}</p>
      </div>
    </div>
  );
});

// Highly optimized posts grid component
const PostsGrid = memo(({ posts, currentSlide, onPostClick }) => {
  // Pre-computed visible posts for maximum performance
  const visiblePosts = useMemo(() => {
    return posts.slice(
      currentSlide,
      currentSlide + CONSTANTS.CAROUSEL_SETTINGS.VISIBLE_ITEMS
    );
  }, [posts, currentSlide]);

  return (
    <div className={STYLES.grid}>
      {visiblePosts.map((post) => (
        <InstagramCard key={post.id} post={post} onPostClick={onPostClick} />
      ))}
    </div>
  );
});

// Highly optimized header component
const SectionHeader = memo(({ instagramId, onInstagramClick }) => {
  // Pre-computed Instagram profile URL
  const instagramUrl = useMemo(() => {
    return UTILS.getInstagramProfileUrl(instagramId);
  }, [instagramId]);

  // Pre-computed click handler
  const handleInstagramClick = useCallback(() => {
    if (onInstagramClick) {
      onInstagramClick(instagramUrl);
    } else {
      window.open(instagramUrl, "_blank", "noopener,noreferrer");
    }
  }, [instagramUrl, onInstagramClick]);

  return (
    <div className={STYLES.header}>
      <div className={STYLES.titleContainer}>
        <div className={STYLES.accentLine}></div>
        <h2 className={STYLES.title}>
          Follow us on Instagram{" "}
          <button
            onClick={handleInstagramClick}
            className={STYLES.instagramLink}
          >
            @{instagramId}
          </button>
        </h2>
      </div>
      <p className={STYLES.subtitle}>Explore Our Latest Fashion Posts</p>
    </div>
  );
});

// Loading component
const LoadingSpinner = memo(() => (
  <div className={STYLES.loading}>
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
    <span className="ml-2 text-gray-600">Loading Instagram posts...</span>
  </div>
));

// Error component
const ErrorMessage = memo(({ message, onRetry }) => (
  <div className={STYLES.error}>
    <p>{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Retry
      </button>
    )}
  </div>
));

// Main highly optimized InstagramFollow component
const InstagramFollow = memo(
  ({
    instagramId = CONSTANTS.DEFAULT_INSTAGRAM_ID,
    accessToken = null,
    onInstagramClick = null,
    onPostClick = null,
    autoSlide = true,
    className = "",
    ...props
  }) => {
    // State management with optimized initial values
    const [currentSlide, setCurrentSlide] = useState(0);
    const [posts, setPosts] = useState(DUMMY_POSTS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isUsingRealData, setIsUsingRealData] = useState(false);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    // Pre-computed navigation handlers for maximum performance
    const nextSlide = useCallback(() => {
      setCurrentSlide(
        (prev) =>
          (prev + 1) %
          Math.max(
            1,
            posts.length - CONSTANTS.CAROUSEL_SETTINGS.VISIBLE_ITEMS + 1
          )
      );
    }, [posts.length]);

    const prevSlide = useCallback(() => {
      setCurrentSlide(
        (prev) =>
          (prev -
            1 +
            Math.max(
              1,
              posts.length - CONSTANTS.CAROUSEL_SETTINGS.VISIBLE_ITEMS + 1
            )) %
          Math.max(
            1,
            posts.length - CONSTANTS.CAROUSEL_SETTINGS.VISIBLE_ITEMS + 1
          )
      );
    }, [posts.length]);

    // Throttled navigation handlers for better performance
    const throttledNextSlide = useMemo(
      () => UTILS.throttle(nextSlide, CONSTANTS.PERFORMANCE.THROTTLE_DELAY),
      [nextSlide]
    );

    const throttledPrevSlide = useMemo(
      () => UTILS.throttle(prevSlide, CONSTANTS.PERFORMANCE.THROTTLE_DELAY),
      [prevSlide]
    );

    // Pre-computed Instagram click handler
    const handleInstagramClick = useCallback(
      (url) => {
        if (onInstagramClick) {
          onInstagramClick(url);
        } else {
          window.open(url, "_blank", "noopener,noreferrer");
        }
      },
      [onInstagramClick]
    );

    // Pre-computed post click handler
    const handlePostClick = useCallback(
      (post) => {
        if (onPostClick) {
          onPostClick(post);
        } else if (post.permalink) {
          window.open(post.permalink, "_blank", "noopener,noreferrer");
        }
      },
      [onPostClick]
    );

    // Pre-computed retry handler
    const handleRetry = useCallback(() => {
      setError(null);
      setLoading(true);
      // Retry logic will be implemented when access token is available
    }, []);

    // Touch handlers for mobile optimization
    const handleTouchStart = useCallback((e) => {
      setTouchStart(e.targetTouches[0].clientX);
    }, []);

    const handleTouchMove = useCallback((e) => {
      setTouchEnd(e.targetTouches[0].clientX);
    }, []);

    const handleTouchEnd = useCallback(() => {
      if (!touchStart || !touchEnd) return;

      const distance = touchStart - touchEnd;
      const isLeftSwipe =
        distance > CONSTANTS.CAROUSEL_SETTINGS.TOUCH_THRESHOLD;
      const isRightSwipe =
        distance < -CONSTANTS.CAROUSEL_SETTINGS.TOUCH_THRESHOLD;

      if (isLeftSwipe) {
        throttledNextSlide();
      } else if (isRightSwipe) {
        throttledPrevSlide();
      }
    }, [touchStart, touchEnd, throttledNextSlide, throttledPrevSlide]);

    // Fetch Instagram posts when access token is provided
    useEffect(() => {
      if (accessToken && instagramId !== CONSTANTS.DEFAULT_INSTAGRAM_ID) {
        setLoading(true);
        setError(null);

        UTILS.fetchInstagramPosts(instagramId, accessToken)
          .then((instagramPosts) => {
            if (instagramPosts.length > 0) {
              const transformedPosts =
                UTILS.transformInstagramData(instagramPosts);
              setPosts(transformedPosts);
              setIsUsingRealData(true);
            } else {
              setPosts(DUMMY_POSTS);
              setIsUsingRealData(false);
            }
          })
          .catch((err) => {
            console.error("Failed to fetch Instagram posts:", err);
            setError("Failed to load Instagram posts. Using fallback images.");
            setPosts(DUMMY_POSTS);
            setIsUsingRealData(false);
          })
          .finally(() => {
            setLoading(false);
          });
      }
    }, [accessToken, instagramId]);

    // Auto-slide functionality with pause on hover
    useEffect(() => {
      if (
        autoSlide &&
        posts.length > CONSTANTS.CAROUSEL_SETTINGS.VISIBLE_ITEMS
      ) {
        const interval = setInterval(
          nextSlide,
          CONSTANTS.CAROUSEL_SETTINGS.AUTO_SLIDE_INTERVAL
        );
        return () => clearInterval(interval);
      }
    }, [autoSlide, posts.length, nextSlide]);

    // Cleanup effect for performance
    useEffect(() => {
      return () => {
        // Clear any pending timeouts or intervals
        UTILS.clearCache();
      };
    }, []);

    // Pre-computed navigation state
    const navigationState = useMemo(() => {
      const maxSlide = Math.max(
        0,
        posts.length - CONSTANTS.CAROUSEL_SETTINGS.VISIBLE_ITEMS
      );
      return {
        canGoLeft: currentSlide > 0,
        canGoRight: currentSlide < maxSlide,
        maxSlide,
      };
    }, [currentSlide, posts.length]);

    // Pre-computed content for maximum performance
    const content = useMemo(() => {
      if (loading) {
        return <LoadingSpinner />;
      }

      if (error) {
        return <ErrorMessage message={error} onRetry={handleRetry} />;
      }

      return (
        <PostsGrid
          posts={posts}
          currentSlide={currentSlide}
          onPostClick={handlePostClick}
        />
      );
    }, [loading, error, posts, currentSlide, handlePostClick, handleRetry]);

    return (
      <section
        className={`${STYLES.section} ${STYLES.sectionBg} ${className}`}
        {...props}
      >
        <div className={STYLES.container}>
          <SectionHeader
            instagramId={instagramId}
            onInstagramClick={handleInstagramClick}
          />
          <div
            className={STYLES.carousel}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <NavArrow
              direction="left"
              onClick={throttledPrevSlide}
              disabled={!navigationState.canGoLeft}
            />
            <NavArrow
              direction="right"
              onClick={throttledNextSlide}
              disabled={!navigationState.canGoRight}
            />
            {content}
          </div>
        </div>
      </section>
    );
  }
);

// Add display names for debugging
InstagramFollow.displayName = "InstagramFollow";
NavArrow.displayName = "NavArrow";
InstagramCard.displayName = "InstagramCard";
PostsGrid.displayName = "PostsGrid";
SectionHeader.displayName = "SectionHeader";
LoadingSpinner.displayName = "LoadingSpinner";
ErrorMessage.displayName = "ErrorMessage";

export default InstagramFollow;
