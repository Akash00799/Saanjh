"use client";

import { useEffect } from "react";

// Performance monitoring component
const PerformanceMonitor = ({ children }) => {
  useEffect(() => {
    // Web Vitals monitoring
    if (typeof window !== "undefined" && "performance" in window) {
      // Largest Contentful Paint
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.entryType === "largest-contentful-paint") {
            console.log("LCP:", entry.startTime);
          }
        });
      });

      try {
        observer.observe({ entryTypes: ["largest-contentful-paint"] });
      } catch (e) {
        // Fallback for browsers that don't support LCP
        console.log("LCP monitoring not supported");
      }

      // First Input Delay (FID) monitoring
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.entryType === "first-input") {
            const fid = entry.processingStart - entry.startTime;
            console.log("FID:", fid);
          }
        });
      });

      try {
        fidObserver.observe({ entryTypes: ["first-input"] });
      } catch (e) {
        console.log("FID monitoring not supported");
      }

      // Cumulative Layout Shift (CLS) monitoring
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        console.log("CLS:", clsValue);
      });

      try {
        clsObserver.observe({ entryTypes: ["layout-shift"] });
      } catch (e) {
        console.log("CLS monitoring not supported");
      }

      // Navigation timing
      window.addEventListener("load", () => {
        const navigation = performance.getEntriesByType("navigation")[0];
        console.log(
          "Page Load Time:",
          navigation.loadEventEnd - navigation.fetchStart
        );
        console.log(
          "DOM Content Loaded:",
          navigation.domContentLoadedEventEnd - navigation.fetchStart
        );
        console.log(
          "Time to Interactive:",
          navigation.domInteractive - navigation.fetchStart
        );
      });

      // Resource timing
      const resourceObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          if (entry.initiatorType === "img" && entry.duration > 1000) {
            console.warn("Slow image load:", entry.name, entry.duration);
          }
        });
      });

      try {
        resourceObserver.observe({ entryTypes: ["resource"] });
      } catch (e) {
        console.log("Resource timing not supported");
      }

      return () => {
        observer.disconnect();
        fidObserver.disconnect();
        clsObserver.disconnect();
        resourceObserver.disconnect();
      };
    }
  }, []);

  return children;
};

export default PerformanceMonitor;
