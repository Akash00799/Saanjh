import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { cartAPI } from "@/services/api";

// Async thunks for cart API calls
export const syncCartToServer = createAsyncThunk(
  "cart/syncCartToServer",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { cart } = getState();
      const userId = getState().profile?.user?.id;

      if (!userId) {
        // If user not logged in, just return local cart
        return cart.items;
      }

      // Sync with server
      const response = await cartAPI.getCart(userId);
      return response.items || cart.items;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addItemToServer = createAsyncThunk(
  "cart/addItemToServer",
  async (item, { getState, rejectWithValue }) => {
    try {
      const userId = getState().profile?.user?.id;

      if (!userId) {
        // If user not logged in, just return the item
        return item;
      }

      const response = await cartAPI.addToCart(userId, item);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

function readCartFromStorage() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const initialState = {
  items: readCartFromStorage(),
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  lastUpdated: null,
  isSyncing: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      const product = action.payload;
      console.log("Cart slice - adding item:", product);
      console.log(
        "Item details - ID:",
        product.id,
        "Size:",
        product.selectedSize,
        "Color:",
        product.selectedColor
      );
      console.log("Current cart items:", state.items);

      const existing = state.items.find((i) => {
        // Normalize values for comparison (trim whitespace, handle null/undefined)
        const existingSize = (i.selectedSize || "").toString().trim();
        const existingColor = (i.selectedColor || "").toString().trim();
        const newSize = (product.selectedSize || "").toString().trim();
        const newColor = (product.selectedColor || "").toString().trim();

        const isMatch =
          i.id === product.id &&
          existingSize === newSize &&
          existingColor === newColor;

        console.log("Comparing items:");
        console.log("Existing item:", {
          id: i.id,
          size: existingSize,
          color: existingColor,
        });
        console.log("New item:", {
          id: product.id,
          size: newSize,
          color: newColor,
        });
        console.log("Is match:", isMatch);
        console.log("Size match:", existingSize === newSize);
        console.log("Color match:", existingColor === newColor);

        return isMatch;
      });

      if (existing) {
        existing.quantity += product.quantity || 1;
        console.log("Updated existing item quantity:", existing.quantity);
      } else {
        const newItem = {
          ...product,
          quantity: product.quantity || 1,
          addedAt: new Date().toISOString(),
        };
        state.items.push(newItem);
        console.log("Added new item to cart:", newItem);
      }

      state.lastUpdated = new Date().toISOString();
      console.log("Final cart items:", state.items);

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(state.items));
      }
    },

    removeItem(state, action) {
      const { id, selectedSize, selectedColor } = action.payload;
      state.items = state.items.filter(
        (i) =>
          !(
            i.id === id &&
            i.selectedSize === selectedSize &&
            i.selectedColor === selectedColor
          )
      );
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(state.items));
      }
    },

    setQuantity(state, action) {
      const { id, quantity, selectedSize, selectedColor } = action.payload;
      const item = state.items.find(
        (i) =>
          i.id === id &&
          i.selectedSize === selectedSize &&
          i.selectedColor === selectedColor
      );

      if (item) {
        item.quantity = Math.max(1, quantity);
        state.lastUpdated = new Date().toISOString();
      }

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(state.items));
      }
    },

    clearCart(state) {
      state.items = [];
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(state.items));
      }
    },

    loadCartFromStorage(state) {
      state.items = readCartFromStorage();
    },

    setCartItems(state, action) {
      state.items = action.payload;
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(state.items));
      }
    },

    clearError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Sync Cart to Server
      .addCase(syncCartToServer.pending, (state) => {
        state.isSyncing = true;
        state.error = null;
      })
      .addCase(syncCartToServer.fulfilled, (state, action) => {
        state.isSyncing = false;
        state.items = action.payload;
        state.status = "succeeded";
      })
      .addCase(syncCartToServer.rejected, (state, action) => {
        state.isSyncing = false;
        state.error = action.payload;
        state.status = "failed";
      })
      // Add Item to Server
      .addCase(addItemToServer.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(addItemToServer.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Server response might have different structure
        if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      .addCase(addItemToServer.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const {
  addItem,
  removeItem,
  setQuantity,
  clearCart,
  loadCartFromStorage,
  setCartItems,
  clearError,
} = cartSlice.actions;

export default cartSlice.reducer;
