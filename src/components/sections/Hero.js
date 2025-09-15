"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Image from "next/image";
import { Pagination } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [preloadedImages, setPreloadedImages] = useState(new Set());
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  // Banner images array - memoized for performance
  const banners = useMemo(
    () => [
      "/Banner1.jpg",
      "/Banner2.jpg",
      "/Banner3.jpg",
      "/Banner4.jpg",
      "/Banner5.jpg",
      "/Banner6.jpg",
      "/Banner7.jpg",
      "/Banner8.jpg",
      "/Banner9.jpg",
      "/Banner10.jpg",
      "/Banner11.jpg",
      "/Banner12.jpg",
      "/Banner13.jpg",
    ],
    []
  );

  // Preload images for better performance
  const preloadImages = useCallback(async () => {
    const imagePromises = banners.map((src) => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.onload = () => {
          setPreloadedImages((prev) => new Set([...prev, src]));
          resolve(src);
        };
        img.onerror = reject;
        img.src = src;
      });
    });

    try {
      await Promise.allSettled(imagePromises);
    } catch (error) {
      console.warn("Some images failed to preload:", error);
    }
  }, [banners]);

  // Preload images on mount
  useEffect(() => {
    preloadImages();
  }, [preloadImages]);

  // Optimized handlers with useCallback
  const handlePageChange = useCallback(
    (event, page) => {
      const newPage = page - 1;
      if (newPage === currentPage) return;

      setIsLoading(true);
      setCurrentPage(newPage);
      setIsAutoPlay(false);

      // Reset loading state after transition
      timeoutRef.current = setTimeout(() => {
        setIsLoading(false);
      }, 700);
    },
    [currentPage]
  );

  const handlePrevious = useCallback(() => {
    setIsLoading(true);
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : banners.length - 1));
    setIsAutoPlay(false);

    timeoutRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 700);
  }, [banners.length]);

  const handleNext = useCallback(() => {
    setIsLoading(true);
    setCurrentPage((prev) => (prev < banners.length - 1 ? prev + 1 : 0));
    setIsAutoPlay(false);

    timeoutRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 700);
  }, [banners.length]);

  // Auto-play functionality with optimized interval
  useEffect(() => {
    if (!isAutoPlay) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setCurrentPage((prev) => (prev < banners.length - 1 ? prev + 1 : 0));
    }, 15000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isAutoPlay, banners.length]);

  // Pause auto-play on hover with debounce
  const handleMouseEnter = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsAutoPlay(false);
    }, 100);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsAutoPlay(true);
    }, 200);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === " ") {
        e.preventDefault();
        setIsAutoPlay((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handlePrevious, handleNext]);

  // Animation variants
  const imageVariants = {
    enter: {
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)",
    },
    center: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      filter: "blur(5px)",
    },
  };

  const dotVariants = {
    inactive: {
      scale: 1,
      opacity: 0.7,
    },
    active: {
      scale: 1.2,
      opacity: 1,
    },
  };

  return (
    <motion.section
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background Pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative w-full h-screen flex items-center justify-center">
        {/* Dynamic Banner Image with Framer Motion */}
        <div className="relative w-full h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              className="relative w-full h-full"
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.7,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <Image
                src={banners[currentPage]}
                alt={`Premium Banner ${currentPage + 1}`}
                fill
                className="object-cover"
                priority={currentPage === 0}
                quality={95}
                sizes="100vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Futuristic Auto-play Indicator */}
      <motion.div
        className="absolute top-6 right-6 flex items-center space-x-3 z-20"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          className={`w-3 h-3 rounded-full ${
            isAutoPlay ? "bg-emerald-400" : "bg-red-400"
          } shadow-lg`}
          animate={{
            scale: isAutoPlay ? [1, 1.2, 1] : 1,
            opacity: isAutoPlay ? [0.7, 1, 0.7] : 1,
          }}
          transition={{
            duration: 2,
            repeat: isAutoPlay ? Infinity : 0,
            ease: "easeInOut",
          }}
        />
        <span className="text-white/90 text-sm font-medium tracking-wide">
          {isAutoPlay ? "AUTO" : "PAUSED"}
        </span>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 z-20"
        initial={{ width: "0%" }}
        animate={{ width: isAutoPlay ? "100%" : "0%" }}
        transition={{
          duration: 15,
          ease: "linear",
          repeat: isAutoPlay ? Infinity : 0,
        }}
      />

      {/* Futuristic Pagination */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Pagination
          count={banners.length}
          page={currentPage + 1}
          onChange={handlePageChange}
          color="primary"
          size="small"
          hidePrevButton
          hideNextButton
          sx={{
            "& .MuiPaginationItem-root": {
              color: "rgba(255, 255, 255, 0.6)",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "50%",
              minWidth: "18px",
              width: "18px",
              height: "18px",
              margin: "0 8px",
              backdropFilter: "blur(10px)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.3)",
                color: "white",
                transform: "scale(1.1)",
                boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
              },
              "&.Mui-selected": {
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                color: "black",
                boxShadow: "0 0 25px rgba(255, 255, 255, 0.5)",
                "&:hover": {
                  backgroundColor: "white",
                  transform: "scale(1.15)",
                },
              },
            },
            "& .MuiPaginationItem-ellipsis": {
              display: "none",
            },
          }}
        />
      </motion.div>

      {/* Futuristic Navigation Arrows */}
      <motion.button
        onClick={handlePrevious}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-20 border border-white/20"
        whileHover={{ scale: 1.1, x: -2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 20 20"
          whileHover={{ x: -2 }}
        >
          <path
            fillRule="evenodd"
            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </motion.svg>
      </motion.button>

      <motion.button
        onClick={handleNext}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-20 border border-white/20"
        whileHover={{ scale: 1.1, x: 2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 20 20"
          whileHover={{ x: 2 }}
        >
          <path
            fillRule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </motion.svg>
      </motion.button>

      {/* Keyboard Shortcuts Info */}
      <motion.div
        className="absolute bottom-6 right-6 text-white/60 text-xs font-mono z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <div>← → Navigate</div>
        <div>Space Pause/Play</div>
      </motion.div>
    </motion.section>
  );
}
