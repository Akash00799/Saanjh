import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { wishlistAPI } from "@/services/api";

// Async thunks for wishlist API calls
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (_, { getState, rejectWithValue }) => {
    try {
      const userId = getState().profile?.user?.id;

      if (!userId) {
        // If user not logged in, return local wishlist
        const localWishlist = localStorage.getItem("wishlist");
        return localWishlist ? JSON.parse(localWishlist) : [];
      }

      const response = await wishlistAPI.getWishlist(userId);
      return response.items || response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addToWishlistServer = createAsyncThunk(
  "wishlist/addToWishlistServer",
  async (productId, { getState, rejectWithValue }) => {
    try {
      const userId = getState().profile?.user?.id;

      if (!userId) {
        // If user not logged in, just return success
        return { success: true, productId };
      }

      const response = await wishlistAPI.addToWishlist(userId, productId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeFromWishlistServer = createAsyncThunk(
  "wishlist/removeFromWishlistServer",
  async (productId, { getState, rejectWithValue }) => {
    try {
      const userId = getState().profile?.user?.id;

      if (!userId) {
        // If user not logged in, just return success
        return { success: true, productId };
      }

      const response = await wishlistAPI.removeFromWishlist(userId, productId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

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
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    lastUpdated: null,
    isSyncing: false,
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

        state.lastUpdated = new Date().toISOString();

        // Save to localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("wishlist", JSON.stringify(state.items));
        }
      }
    },

    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.id !== productId);
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("wishlist", JSON.stringify(state.items));
      }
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

      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("wishlist", JSON.stringify(state.items));
      }
    },

    clearWishlist: (state) => {
      state.items = [];
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("wishlist", JSON.stringify(state.items));
      }
    },

    setWishlistItems: (state, action) => {
      state.items = action.payload;
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("wishlist", JSON.stringify(state.items));
      }
    },

    loadWishlistFromStorage: (state) => {
      state.items = getInitialWishlist();
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch Wishlist
      .addCase(fetchWishlist.pending, (state) => {
        state.isSyncing = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.isSyncing = false;
        state.items = action.payload;
        state.status = "succeeded";
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.isSyncing = false;
        state.error = action.payload;
        state.status = "failed";
      })
      // Add to Wishlist Server
      .addCase(addToWishlistServer.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addToWishlistServer.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Server response might have different structure
        if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      .addCase(addToWishlistServer.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Remove from Wishlist Server
      .addCase(removeFromWishlistServer.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(removeFromWishlistServer.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Server response might have different structure
        if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      .addCase(removeFromWishlistServer.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
  setWishlistItems,
  loadWishlistFromStorage,
  clearError,
} = wishlistSlice.actions;

export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectIsInWishlist = (productId) => (state) =>
  state.wishlist.items.some((item) => item.id === productId);
export const selectWishlistStatus = (state) => state.wishlist.status;
export const selectWishlistError = (state) => state.wishlist.error;

export default wishlistSlice.reducer;
