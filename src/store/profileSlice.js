import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { userAPI, orderAPI } from "@/services/api";

// Async thunks for profile API calls
export const fetchUserProfile = createAsyncThunk(
  "profile/fetchUserProfile",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await userAPI.getProfile(userId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  "profile/updateUserProfile",
  async ({ userId, updates }, { rejectWithValue }) => {
    try {
      const response = await userAPI.updateProfile(userId, updates);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchUserOrders = createAsyncThunk(
  "profile/fetchUserOrders",
  async ({ userId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await orderAPI.getUserOrders(userId, page, limit);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  user: {
    id: null,
    firstName: "Rahul",
    lastName: "Pareek",
    email: "obo@gmail.com",
    contactNumber: "9012345678",
    name: "Shreya Sharma",
    isLoggedIn: true, // Set to true for demo purposes
  },
  addresses: [
    {
      id: 1,
      name: "Ankit Soni",
      address:
        "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
      phone: "9012345678",
      isDefault: true,
    },
  ],
  orders: [
    {
      id: "0123456789",
      date: "April 10, 2025",
      status: "Delivered",
      statusText: "Your item has been delivered",
      product: {
        name: "Cotton slub printed straight line Saanjh by ashi Monochrome printed kurti",
        price: "₹ 500.00",
        size: "M",
        color: "Black",
        image: "/products/kurti.jpg",
      },
      shipping: {
        name: "Ankit Soni",
        address:
          "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
        phone: "9012345678",
      },
      pricing: {
        listPrice: 25999,
        sellingPrice: 25999,
        extraDiscount: 3000,
        specialPrice: 22999,
        deliveryCharge: 99,
        totalAmount: 23098,
      },
    },
  ],
  coupons: [
    {
      id: 1,
      title: "Extra ₹ 500 Off on Grocery",
      description:
        "Extra ₹ 500 Off on Grocery [Valid till: 11:59 PM, 30 April]",
      validTill: "Valid till 30 April, 2025",
      offer: "10% upto100 off on Baby Care",
      benefits: "10% upto100 off on Baby Care",
      duration: "1st to 31st August 2005",
    },
  ],
  transactions: [
    {
      id: 1,
      description: "Paid on My Ace Bazar",
      location: "My Ace Bazar Balance, UP",
      date: "20 May, 2025 5:35 PM",
      amount: -1000,
      type: "debit",
    },
  ],
  wishlist: [],
  isLoading: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    // User Profile Actions
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },

    // Authentication Actions
    login: (state, action) => {
      state.user = { ...state.user, ...action.payload, isLoggedIn: true };
    },

    logout: (state) => {
      state.user = {
        id: null,
        firstName: "",
        lastName: "",
        email: "",
        contactNumber: "",
        name: "",
        isLoggedIn: false,
      };
      state.addresses = [];
      state.orders = [];
      state.coupons = [];
      state.transactions = [];
      state.wishlist = [];
    },

    // Address Actions
    addAddress: (state, action) => {
      const newAddress = {
        id: Date.now(),
        ...action.payload,
      };
      state.addresses.push(newAddress);
    },

    updateAddress: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.addresses.findIndex((addr) => addr.id === id);
      if (index !== -1) {
        state.addresses[index] = { ...state.addresses[index], ...updates };
      }
    },

    removeAddress: (state, action) => {
      state.addresses = state.addresses.filter(
        (addr) => addr.id !== action.payload
      );
    },

    setDefaultAddress: (state, action) => {
      // Remove default from all addresses
      state.addresses.forEach((addr) => (addr.isDefault = false));
      // Set new default
      const index = state.addresses.findIndex(
        (addr) => addr.id === action.payload
      );
      if (index !== -1) {
        state.addresses[index].isDefault = true;
      }
    },

    // Order Actions
    addOrder: (state, action) => {
      state.orders.unshift(action.payload);
    },

    updateOrderStatus: (state, action) => {
      const { orderId, status, statusText } = action.payload;
      const order = state.orders.find((order) => order.id === orderId);
      if (order) {
        order.status = status;
        order.statusText = statusText;
      }
    },

    // Coupon Actions
    addCoupon: (state, action) => {
      state.coupons.push(action.payload);
    },

    removeCoupon: (state, action) => {
      state.coupons = state.coupons.filter(
        (coupon) => coupon.id !== action.payload
      );
    },

    // Transaction Actions
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
    },

    // Wishlist Actions
    addToWishlist: (state, action) => {
      const existingItem = state.wishlist.find(
        (item) => item.id === action.payload.id
      );
      if (!existingItem) {
        state.wishlist.push(action.payload);
      }
    },

    removeFromWishlist: (state, action) => {
      state.wishlist = state.wishlist.filter(
        (item) => item.id !== action.payload
      );
    },

    // Loading and Error Actions
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch User Profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { ...state.user, ...action.payload };
        state.status = "succeeded";
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.status = "failed";
      })
      // Update User Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { ...state.user, ...action.payload };
        state.status = "succeeded";
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.status = "failed";
      })
      // Fetch User Orders
      .addCase(fetchUserOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders || action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.status = "failed";
      });
  },
});

export const {
  updateProfile,
  login,
  logout,
  addAddress,
  updateAddress,
  removeAddress,
  setDefaultAddress,
  addOrder,
  updateOrderStatus,
  addCoupon,
  removeCoupon,
  addTransaction,
  addToWishlist,
  removeFromWishlist,
  setLoading,
  setError,
  clearError,
} = profileSlice.actions;

export default profileSlice.reducer;
