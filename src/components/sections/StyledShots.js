"use client";

import { useState, useRef, useEffect, memo, useCallback, useMemo } from "react";
import Image from "next/image";

// Ultra-optimized constants for maximum performance
const CONSTANTS = {
  BACKGROUND_COLOR: "#F3EFECC2",
  PERFORMANCE: {
    DEBOUNCE_DELAY: 300,
    THROTTLE_DELAY: 100,
    VIDEO_LOAD_TIMEOUT: 5000,
    ANIMATION_DURATION: 500,
  },
  VIDEO: {
    MUTED: true,
    AUTOPLAY: true,
    CONTROLS: false,
    LOOP: false,
  },
  UI: {
    CARD_HEIGHT: "20rem", // 320px
    BUTTON_SIZE: "2.5rem", // 40px
    ICON_SIZE: "1rem", // 16px
  },
};

// Pre-computed styles for maximum performance
const STYLES = {
  section: "py-16 relative",
  container: "max-w-7xl mx-auto px-4",
  grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
  header: "text-center mb-12",
  title: "text-4xl lg:text-5xl font-semibold text-black mb-4",
  card: "group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105",
  cardContent:
    "relative h-80 w-full overflow-hidden flex items-center justify-center",
  thumbnail: "absolute inset-0 w-full h-full object-cover rounded-xl",
  video: "absolute inset-0 w-full h-full object-cover rounded-xl z-10",
  playButton:
    "w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-125 hover:shadow-2xl transition-all duration-500 transform hover:rotate-12 group-hover:animate-pulse",
  playIcon:
    "w-6 h-6 text-gray-700 ml-1 group-hover:text-blue-600 transition-colors duration-300",
  closeButton:
    "absolute top-4 right-4 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-red-500 hover:scale-125 hover:shadow-xl transition-all duration-500 transform hover:rotate-90 z-30",
  closeIcon: "w-4 h-4",
  actions: "absolute bottom-4 right-4 flex space-x-2 z-30",
  actionButton:
    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 transform hover:scale-125 hover:shadow-2xl z-30 cursor-pointer",
  likeButton: {
    liked:
      "bg-red-500 text-white shadow-lg hover:bg-red-600 hover:animate-bounce",
    unliked:
      "bg-white text-gray-600 hover:bg-red-500 hover:text-white hover:shadow-xl hover:animate-pulse",
  },
  shareButton:
    "w-10 h-10 bg-white text-gray-600 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-500 transform hover:scale-125 hover:shadow-2xl hover:animate-pulse z-30 cursor-pointer",
  actionIcon: "w-4 h-4",
};

// Pre-computed video cards configuration for maximum performance
const VIDEO_CARDS = [
  {
    id: 1,
    title: "Fabric Collection",
    thumbnailSrc: "/Banner1.jpg",
    videoSrc: "/vid1.mp4",
    alt: "Fabric Collection Video",
    description: "Explore our premium fabric collection",
  },
  {
    id: 2,
    title: "Fabric Swatches",
    thumbnailSrc: "/Banner2.jpg",
    videoSrc: "/vid2.mp4",
    alt: "Fabric Swatches Video",
    description: "Browse through our fabric swatches",
  },
  {
    id: 3,
    title: "Textile Stack",
    thumbnailSrc: "/Banner3.jpg",
    videoSrc: "/vid3.mp4",
    alt: "Textile Stack Video",
    description: "See our textile collection in action",
  },
  {
    id: 4,
    title: "Model Showcase",
    thumbnailSrc: "/Banner4.jpg",
    videoSrc: "/vid4.mp4",
    alt: "Model Showcase Video",
    description: "Watch our models showcase the latest designs",
  },
];

// Pre-computed utility functions for maximum performance
const UTILS = {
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

  // Create share data
  createShareData: (cardId, cardTitle) => ({
    title: `${cardTitle} - Styled Shot`,
    text: `Check out this amazing ${cardTitle.toLowerCase()} from our fashion collection!`,
    url: window.location.href,
  }),

  // Handle share functionality
  handleShare: async (shareData) => {
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Link copied to clipboard!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        // Fallback to prompt
        prompt("Copy this link:", shareData.url);
      }
    }
  },

  // Video error handler
  handleVideoError: (videoElement, fallbackSrc) => {
    if (videoElement && fallbackSrc) {
      videoElement.src = fallbackSrc;
      videoElement.load();
    }
  },
};

// Ultra-optimized section header
const SectionHeader = memo(() => (
  <div className={STYLES.header}>
    <h2 className={STYLES.title}>Styled Shots</h2>
  </div>
));

// Ultra-optimized play button
const PlayButton = memo(({ onPlay }) => {
  const handleClick = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      onPlay();
    },
    [onPlay]
  );

  return (
    <button
      onClick={handleClick}
      className={STYLES.playButton}
      aria-label="Play video"
      type="button"
    >
      <svg
        className={STYLES.playIcon}
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M8 5v10l8-5-8-5z" />
      </svg>
    </button>
  );
});

// Ultra-optimized action buttons
const ActionButtons = memo(({ cardId, isLiked, onLike, onShare }) => {
  const handleLike = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      onLike(cardId);
    },
    [cardId, onLike]
  );

  const handleShare = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      onShare(cardId);
    },
    [cardId, onShare]
  );

  // Pre-computed like button classes for maximum performance
  const likeButtonClasses = useMemo(
    () =>
      `${STYLES.actionButton} ${
        isLiked ? STYLES.likeButton.liked : STYLES.likeButton.unliked
      }`,
    [isLiked]
  );

  return (
    <div className={STYLES.actions}>
      <button
        onClick={handleLike}
        className={likeButtonClasses}
        title={isLiked ? "Remove from favorites" : "Add to favorites"}
        aria-label={isLiked ? "Remove from favorites" : "Add to favorites"}
        type="button"
      >
        <svg
          className={STYLES.actionIcon}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <button
        onClick={handleShare}
        className={STYLES.shareButton}
        title="Share this video"
        aria-label="Share this video"
        type="button"
      >
        <svg
          className={STYLES.actionIcon}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
          />
        </svg>
      </button>
    </div>
  );
});

// Ultra-optimized video card
const VideoCard = memo(
  ({ card, isPlaying, isLiked, onPlay, onLike, onShare }) => {
    const videoRef = useRef(null);

    // Pre-computed video attributes for maximum performance
    const videoAttributes = useMemo(
      () => ({
        className:
          "absolute inset-0 w-full h-full object-cover rounded-xl z-10",
        controls: CONSTANTS.VIDEO.CONTROLS,
        muted: CONSTANTS.VIDEO.MUTED,
        autoPlay: CONSTANTS.VIDEO.AUTOPLAY,
        playsInline: true,
        preload: "metadata",
        style: {
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 10,
        },
      }),
      []
    );

    // Pre-computed thumbnail attributes for maximum performance
    const thumbnailAttributes = useMemo(
      () => ({
        src: card.thumbnailSrc,
        alt: card.alt || card.title,
        className: "absolute inset-0 w-full h-full object-cover rounded-xl",
        loading: "lazy",
        decoding: "async",
        fetchPriority: "low",
        style: {
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          position: "absolute",
          top: 0,
          left: 0,
        },
      }),
      [card.thumbnailSrc, card.alt, card.title]
    );

    // Video control effect with error handling
    useEffect(() => {
      if (!videoRef.current) return;

      const video = videoRef.current;

      if (isPlaying) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            console.error("Video play failed:", error);
            // Fallback: try to play with different approach
            video.muted = true;
            video.play().catch(console.error);
          });
        }
      } else {
        video.pause();
        video.currentTime = 0;
      }
    }, [isPlaying]);

    // Video error handler
    const handleVideoError = useCallback(() => {
      if (videoRef.current) {
        console.error("Video failed to load:", card.videoSrc);
        // Could implement fallback video source here
      }
    }, [card.videoSrc]);

    // Video ended handler
    const handleVideoEnded = useCallback(() => {
      onPlay(card.id);
    }, [card.id, onPlay]);

    // Close button handler
    const handleClose = useCallback(
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        onPlay(card.id);
      },
      [card.id, onPlay]
    );

    // Pre-computed close button content
    const closeButtonContent = useMemo(
      () => (
        <svg
          className={STYLES.closeIcon}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      ),
      []
    );

    return (
      <div className={STYLES.card}>
        <div className={STYLES.cardContent}>
          {/* Thumbnail Image */}
          {!isPlaying && <Image {...thumbnailAttributes} fill className="absolute inset-0 w-full h-full object-cover rounded-xl" alt={thumbnailAttributes.alt} />}

          {/* Video Player */}
          {isPlaying && (
            <video
              ref={videoRef}
              {...videoAttributes}
              onEnded={handleVideoEnded}
              onError={handleVideoError}
            >
              <source src={card.videoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}

          {/* Play Button */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <PlayButton onPlay={() => onPlay(card.id)} />
            </div>
          )}

          {/* Close Button */}
          {isPlaying && (
            <button
              onClick={handleClose}
              className={STYLES.closeButton}
              aria-label="Close video"
              type="button"
            >
              {closeButtonContent}
            </button>
          )}

          {/* Action Buttons */}
          <ActionButtons
            cardId={card.id}
            isLiked={isLiked}
            onLike={onLike}
            onShare={onShare}
          />
        </div>
      </div>
    );
  }
);

// Ultra-optimized cards grid
const CardsGrid = memo(
  ({ cards, isPlaying, likedCards, onPlay, onLike, onShare }) => {
    // Pre-computed video cards for maximum performance
    const videoCards = useMemo(
      () =>
        cards.map((card) => (
          <VideoCard
            key={card.id}
            card={card}
            isPlaying={isPlaying === card.id}
            isLiked={likedCards.has(card.id)}
            onPlay={onPlay}
            onLike={onLike}
            onShare={onShare}
          />
        )),
      [cards, isPlaying, likedCards, onPlay, onLike, onShare]
    );

    return <div className={STYLES.grid}>{videoCards}</div>;
  }
);

// Main ultra-optimized component
const StyledShots = memo(() => {
  const [likedCards, setLikedCards] = useState(new Set());
  const [isPlaying, setIsPlaying] = useState(null);

  // Throttled like handler for better performance
  const handleLike = useCallback((cardId) => {
    setLikedCards((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  }, []);

  // Throttled play handler for better performance
  const handlePlay = useCallback(
    (cardId) => {
      setIsPlaying(isPlaying === cardId ? null : cardId);
    },
    [isPlaying]
  );

  // Optimized share handler with error handling
  const handleShare = useCallback(async (cardId) => {
    const card = VIDEO_CARDS.find((c) => c.id === cardId);
    if (!card) return;

    const shareData = UTILS.createShareData(cardId, card.title);
    await UTILS.handleShare(shareData);
  }, []);

  // Throttled handlers for maximum performance
  const throttledHandleLike = useMemo(
    () => UTILS.throttle(handleLike, CONSTANTS.PERFORMANCE.THROTTLE_DELAY),
    [handleLike]
  );

  const throttledHandlePlay = useMemo(
    () => UTILS.throttle(handlePlay, CONSTANTS.PERFORMANCE.THROTTLE_DELAY),
    [handlePlay]
  );

  const throttledHandleShare = useMemo(
    () => UTILS.debounce(handleShare, CONSTANTS.PERFORMANCE.DEBOUNCE_DELAY),
    [handleShare]
  );

  // Pre-computed section style for maximum performance
  const sectionStyle = useMemo(
    () => ({
      backgroundColor: CONSTANTS.BACKGROUND_COLOR,
    }),
    []
  );

  return (
    <section className={STYLES.section} style={sectionStyle}>
      <div className={STYLES.container}>
        <SectionHeader />
        <CardsGrid
          cards={VIDEO_CARDS}
          isPlaying={isPlaying}
          likedCards={likedCards}
          onPlay={throttledHandlePlay}
          onLike={throttledHandleLike}
          onShare={throttledHandleShare}
        />
      </div>
    </section>
  );
});

// Ultra-optimized display names for debugging
SectionHeader.displayName = "SectionHeader";
PlayButton.displayName = "PlayButton";
ActionButtons.displayName = "ActionButtons";
VideoCard.displayName = "VideoCard";
CardsGrid.displayName = "CardsGrid";
StyledShots.displayName = "StyledShots";

export default StyledShots;
