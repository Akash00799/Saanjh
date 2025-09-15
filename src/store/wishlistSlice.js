import { createSlice } from "@reduxjs/toolkit";

const getInitialWishlist = () => {
  if (typeof window !== "undefined") {
    try {
      const savedWishlist = localStorage.getItem("wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Error parsing wishlist from localStorage:", error);
      return [];
    }
  }
  return [];
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: getInitialWishlist(),
  },
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (!existingItem) {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.images?.[0] || product.image,
          category: product.category,
          brand: product.brand,
          addedAt: new Date().toISOString(),
        });
      }
    },

    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.id !== productId);
    },

    toggleWishlist: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        state.items = state.items.filter((item) => item.id !== product.id);
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.images?.[0] || product.image,
          category: product.category,
          brand: product.brand,
          addedAt: new Date().toISOString(),
        });
      }
    },

    clearWishlist: (state) => {
      state.items = [];
    },

    setWishlistItems: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
  setWishlistItems,
} = wishlistSlice.actions;

export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectIsInWishlist = (productId) => (state) =>
  state.wishlist.items.some((item) => item.id === productId);

export default wishlistSlice.reducer;
