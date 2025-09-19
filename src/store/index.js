"use client";

import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { useEffect, useState } from "react";
import cartReducer from "@/store/cartSlice";
import productsReducer from "@/store/productsSlice";
import profileReducer from "@/store/profileSlice";
import wishlistReducer from "@/store/wishlistSlice";
import {
  errorMiddleware,
  loggingMiddleware,
  performanceMiddleware,
} from "@/store/middleware/errorMiddleware";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    profile: profileReducer,
    wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    })
      .concat(errorMiddleware.middleware)
      .concat(loggingMiddleware.middleware)
      .concat(performanceMiddleware.middleware),
  devTools: process.env.NODE_ENV !== "production",
});

function persistCart(items) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("cart", JSON.stringify(items));
  } catch {}
}

function persistWishlist(items) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("wishlist", JSON.stringify(items));
  } catch {}
}

export function ReduxProvider({ children }) {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Initialize wishlist from localStorage
    try {
      const savedWishlist = localStorage.getItem("wishlist");
      if (savedWishlist) {
        const wishlistItems = JSON.parse(savedWishlist);
        store.dispatch({
          type: "wishlist/setWishlistItems",
          payload: wishlistItems,
        });
      }
    } catch (error) {
      console.error("Error loading wishlist from localStorage:", error);
    }

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      persistCart(state.cart.items);
      persistWishlist(state.wishlist.items);
    });

    setIsHydrated(true);
    return unsubscribe;
  }, []);

  // Don't render until hydrated to prevent hydration mismatch
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <Provider store={store}>{children}</Provider>;
}

export default store;
