"use client";

import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { useEffect } from "react";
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
    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}

export default store;
