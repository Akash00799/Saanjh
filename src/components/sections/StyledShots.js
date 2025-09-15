"use client";

import { useState, useRef, useEffect, memo, useCallback } from "react";

// Ultra-optimized constants
const BACKGROUND_COLOR = "#F3EFECC2";
const GRID_CLASSES = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6";
const CONTAINER_CLASSES = "max-w-7xl mx-auto px-4";
const SECTION_CLASSES = "py-16 relative";

// Optimized video cards configuration
const VIDEO_CARDS = [
  {
    id: 1,
    title: "Fabric Collection",
    thumbnailSrc: "/Banner1.jpg",
    videoSrc: "/vid1.mp4",
  },
  {
    id: 2,
    title: "Fabric Swatches",
    thumbnailSrc: "/Banner2.jpg",
    videoSrc: "/vid2.mp4",
  },
  {
    id: 3,
    title: "Textile Stack",
    thumbnailSrc: "/Banner3.jpg",
    videoSrc: "/vid3.mp4",
  },
  {
    id: 4,
    title: "Model Showcase",
    thumbnailSrc: "/Banner4.jpg",
    videoSrc: "/vid4.mp4",
  },
];

// Ultra-optimized section header
const SectionHeader = memo(() => (
  <div className="text-center mb-12">
    <h2 className="text-4xl lg:text-5xl font-semibold text-black mb-4">
      Styled Shots
    </h2>
  </div>
));

// Ultra-optimized play button
const PlayButton = memo(({ onPlay }) => (
  <button
    onClick={onPlay}
    className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-125 hover:shadow-2xl transition-all duration-500 transform hover:rotate-12 group-hover:animate-pulse"
  >
    <svg
      className="w-6 h-6 text-gray-700 ml-1 group-hover:text-blue-600 transition-colors duration-300"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M8 5v10l8-5-8-5z" />
    </svg>
  </button>
));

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

  return (
    <div className="absolute bottom-4 right-4 flex space-x-2 z-30">
      <button
        onClick={handleLike}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 transform hover:scale-125 hover:shadow-2xl z-30 cursor-pointer ${
          isLiked
            ? "bg-red-500 text-white shadow-lg hover:bg-red-600 hover:animate-bounce"
            : "bg-white text-gray-600 hover:bg-red-500 hover:text-white hover:shadow-xl hover:animate-pulse"
        }`}
        title={isLiked ? "Remove from favorites" : "Add to favorites"}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <button
        onClick={handleShare}
        className="w-10 h-10 bg-white text-gray-600 rounded-full flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all duration-500 transform hover:scale-125 hover:shadow-2xl hover:animate-pulse z-30 cursor-pointer"
        title="Share this video"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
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

    useEffect(() => {
      if (isPlaying && videoRef.current) {
        videoRef.current.play().catch(console.error);
      } else if (!isPlaying && videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }, [isPlaying]);

    const handleVideoEnded = useCallback(
      () => onPlay(card.id),
      [card.id, onPlay]
    );

    return (
      <div className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105">
        <div className="relative h-80">
          {/* Thumbnail Image */}
          {!isPlaying && (
            <img
              src={card.thumbnailSrc}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          )}

          {/* Video Player */}
          {isPlaying && (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover rounded-xl z-10"
              controls={false}
              onEnded={handleVideoEnded}
              muted
              autoPlay
            >
              <source src={card.videoSrc} type="video/mp4" />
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
              onClick={() => onPlay(card.id)}
              className="absolute top-4 right-4 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-red-500 hover:scale-125 hover:shadow-xl transition-all duration-500 transform hover:rotate-90 z-30"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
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
  ({ cards, isPlaying, likedCards, onPlay, onLike, onShare }) => (
    <div className={GRID_CLASSES}>
      {cards.map((card) => (
        <VideoCard
          key={card.id}
          card={card}
          isPlaying={isPlaying === card.id}
          isLiked={likedCards.has(card.id)}
          onPlay={onPlay}
          onLike={onLike}
          onShare={onShare}
        />
      ))}
    </div>
  )
);

// Main optimized component
function StyledShots() {
  const [likedCards, setLikedCards] = useState(new Set());
  const [isPlaying, setIsPlaying] = useState(null);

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

  const handlePlay = useCallback(
    (cardId) => {
      setIsPlaying(isPlaying === cardId ? null : cardId);
    },
    [isPlaying]
  );

  const handleShare = useCallback((cardId) => {
    const shareData = {
      title: `Styled Shot ${cardId}`,
      text: "Check out this amazing styled shot from our fashion collection!",
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(() => {
        navigator.clipboard.writeText(shareData.url).then(() => {
          alert("Link copied to clipboard!");
        });
      });
    } else {
      navigator.clipboard
        .writeText(shareData.url)
        .then(() => {
          alert("Link copied to clipboard!");
        })
        .catch(() => {
          prompt("Copy this link:", shareData.url);
        });
    }
  }, []);

  return (
    <section
      className={SECTION_CLASSES}
      style={{ backgroundColor: BACKGROUND_COLOR }}
    >
      <div className={CONTAINER_CLASSES}>
        <SectionHeader />
        <CardsGrid
          cards={VIDEO_CARDS}
          isPlaying={isPlaying}
          likedCards={likedCards}
          onPlay={handlePlay}
          onLike={handleLike}
          onShare={handleShare}
        />
      </div>
    </section>
  );
}

// Ultra-optimized display names
SectionHeader.displayName = "SectionHeader";
PlayButton.displayName = "PlayButton";
ActionButtons.displayName = "ActionButtons";
VideoCard.displayName = "VideoCard";
CardsGrid.displayName = "CardsGrid";

export default memo(StyledShots);
