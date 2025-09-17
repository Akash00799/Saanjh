import { createListenerMiddleware } from "@reduxjs/toolkit";

// Error handling middleware
export const errorMiddleware = createListenerMiddleware();

// Listen for rejected actions and handle errors
errorMiddleware.startListening({
  predicate: (action) => action.type.endsWith("/rejected"),
  effect: (action, listenerApi) => {
    const error =
      action.payload || action.error?.message || "An unknown error occurred";

    console.error("Redux Error:", {
      type: action.type,
      error,
      timestamp: new Date().toISOString(),
    });

    // You can add more error handling logic here:
    // - Send to error reporting service
    // - Show toast notifications
    // - Log to analytics
  },
});

// Logging middleware
export const loggingMiddleware = createListenerMiddleware();

// Listen for all actions and log them in development
if (process.env.NODE_ENV === "development") {
  loggingMiddleware.startListening({
    predicate: (action) => !action.type.startsWith("persist/"),
    effect: (action, listenerApi) => {
      console.log("Redux Action:", {
        type: action.type,
        payload: action.payload,
        timestamp: new Date().toISOString(),
        state: listenerApi.getState(),
      });
    },
  });
}

// Performance monitoring middleware
export const performanceMiddleware = createListenerMiddleware();

// Track performance of async actions
performanceMiddleware.startListening({
  predicate: (action) => action.type.includes("/pending"),
  effect: (action, listenerApi) => {
    const startTime = performance.now();

    // Store start time for this action
    listenerApi.dispatch({
      type: "performance/start",
      payload: { actionType: action.type, startTime },
    });
  },
});

performanceMiddleware.startListening({
  predicate: (action) =>
    action.type.includes("/fulfilled") || action.type.includes("/rejected"),
  effect: (action, listenerApi) => {
    const endTime = performance.now();
    const duration = endTime - performance.now();

    console.log("Action Performance:", {
      type: action.type,
      duration: `${duration.toFixed(2)}ms`,
      timestamp: new Date().toISOString(),
    });
  },
});

export default errorMiddleware;
