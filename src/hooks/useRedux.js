import { useSelector, useDispatch } from "react-redux";
import { useCallback, useMemo } from "react";
import {
  // Cart actions
  addItem,
  removeItem,
  setQuantity,
  clearCart,
  syncCartToServer,
  addItemToServer,
} from "@/store/cartSlice";
import {
  // Products actions
  fetchProducts,
  fetchProductById,
  searchProducts,
  setProducts,
  setFilters,
  clearSearchResults,
} from "@/store/productsSlice";
import {
  // Wishlist actions
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
  fetchWishlist,
  addToWishlistServer,
  removeFromWishlistServer,
} from "@/store/wishlistSlice";
import {
  // Profile actions
  updateProfile,
  login,
  logout,
  addAddress,
  updateAddress,
  removeAddress,
  setDefaultAddress,
  fetchUserProfile,
  updateUserProfile,
  fetchUserOrders,
} from "@/store/profileSlice";
import {
  // Selectors
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  selectCartStatus,
  selectCartError,
  selectCartLastUpdated,
  selectCartIsSyncing,
  selectCartSubtotal,
  selectCartTax,
  selectCartGrandTotal,
  selectProducts,
  selectCurrentProduct,
  selectSearchResults,
  selectProductsStatus,
  selectProductsError,
  selectProductsFilters,
  selectProductsPagination,
  selectWishlistItems,
  selectWishlistCount,
  selectIsInWishlist,
  selectWishlistStatus,
  selectWishlistError,
  selectWishlistLastUpdated,
  selectWishlistIsSyncing,
  selectUser,
  selectAddresses,
  selectDefaultAddress,
  selectOrders,
  selectCoupons,
  selectTransactions,
  selectProfileWishlist,
  selectProfileLoading,
  selectProfileError,
  selectAppStatus,
  selectAppErrors,
} from "@/store/selectors";

// Cart Hook
export const useCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);
  const cartSubtotal = useSelector(selectCartSubtotal);
  const cartTax = useSelector(selectCartTax);
  const cartGrandTotal = useSelector(selectCartGrandTotal);
  const cartStatus = useSelector(selectCartStatus);
  const cartError = useSelector(selectCartError);
  const cartLastUpdated = useSelector(selectCartLastUpdated);
  const cartIsSyncing = useSelector(selectCartIsSyncing);

  const addToCart = useCallback(
    (product) => {
      dispatch(addItem(product));
    },
    [dispatch]
  );

  const removeFromCart = useCallback(
    (itemId, selectedSize, selectedColor) => {
      dispatch(removeItem({ id: itemId, selectedSize, selectedColor }));
    },
    [dispatch]
  );

  const updateQuantity = useCallback(
    (itemId, quantity, selectedSize, selectedColor) => {
      dispatch(
        setQuantity({ id: itemId, quantity, selectedSize, selectedColor })
      );
    },
    [dispatch]
  );

  const clearCartItems = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  const syncCart = useCallback(() => {
    dispatch(syncCartToServer());
  }, [dispatch]);

  const addToCartWithSync = useCallback(
    (product) => {
      dispatch(addItem(product));
      dispatch(addItemToServer(product));
    },
    [dispatch]
  );

  return {
    cartItems,
    cartCount,
    cartTotal,
    cartSubtotal,
    cartTax,
    cartGrandTotal,
    cartStatus,
    cartError,
    cartLastUpdated,
    cartIsSyncing,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCartItems,
    syncCart,
    addToCartWithSync,
  };
};

// Products Hook
export const useProducts = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const currentProduct = useSelector(selectCurrentProduct);
  const searchResults = useSelector(selectSearchResults);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const filters = useSelector(selectProductsFilters);
  const pagination = useSelector(selectProductsPagination);

  const fetchProductsData = useCallback(
    (filters = {}) => {
      dispatch(fetchProducts(filters));
    },
    [dispatch]
  );

  const fetchProduct = useCallback(
    (productId) => {
      dispatch(fetchProductById(productId));
    },
    [dispatch]
  );

  const searchProductsData = useCallback(
    (query, filters = {}) => {
      dispatch(searchProducts({ query, filters }));
    },
    [dispatch]
  );

  const setProductsData = useCallback(
    (products) => {
      dispatch(setProducts(products));
    },
    [dispatch]
  );

  const updateFilters = useCallback(
    (newFilters) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch]
  );

  const clearSearch = useCallback(() => {
    dispatch(clearSearchResults());
  }, [dispatch]);

  return {
    products,
    currentProduct,
    searchResults,
    status,
    error,
    filters,
    pagination,
    fetchProducts: fetchProductsData,
    fetchProduct,
    searchProducts: searchProductsData,
    setProducts: setProductsData,
    updateFilters,
    clearSearch,
  };
};

// Wishlist Hook
export const useWishlist = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector(selectWishlistItems);
  const count = useSelector(selectWishlistCount);
  const status = useSelector(selectWishlistStatus);
  const error = useSelector(selectWishlistError);
  const lastUpdated = useSelector(selectWishlistLastUpdated);
  const isSyncing = useSelector(selectWishlistIsSyncing);

  const addToWishlistData = useCallback(
    (product) => {
      dispatch(addToWishlist(product));
      dispatch(addToWishlistServer(product.id));
    },
    [dispatch]
  );

  const removeFromWishlistData = useCallback(
    (productId) => {
      dispatch(removeFromWishlist(productId));
      dispatch(removeFromWishlistServer(productId));
    },
    [dispatch]
  );

  const toggleWishlistData = useCallback(
    (product) => {
      const isInWishlist = wishlistItems.some((item) => item.id === product.id);
      if (isInWishlist) {
        dispatch(removeFromWishlist(product.id));
        dispatch(removeFromWishlistServer(product.id));
      } else {
        dispatch(addToWishlist(product));
        dispatch(addToWishlistServer(product.id));
      }
    },
    [dispatch, wishlistItems]
  );

  const clearWishlistData = useCallback(() => {
    dispatch(clearWishlist());
  }, [dispatch]);

  const fetchWishlistData = useCallback(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  const isInWishlist = useCallback(
    (productId) => {
      return wishlistItems.some((item) => item.id === productId);
    },
    [wishlistItems]
  );

  return {
    wishlistItems,
    count,
    status,
    error,
    lastUpdated,
    isSyncing,
    addToWishlist: addToWishlistData,
    removeFromWishlist: removeFromWishlistData,
    toggleWishlist: toggleWishlistData,
    clearWishlist: clearWishlistData,
    fetchWishlist: fetchWishlistData,
    isInWishlist,
  };
};

// Profile Hook
export const useProfile = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const addresses = useSelector(selectAddresses);
  const orders = useSelector(selectOrders);
  const coupons = useSelector(selectCoupons);
  const transactions = useSelector(selectTransactions);
  const isLoading = useSelector(selectProfileLoading);
  const error = useSelector(selectProfileError);

  const updateProfileData = useCallback(
    (updates) => {
      dispatch(updateProfile(updates));
      if (user.id) {
        dispatch(updateUserProfile({ userId: user.id, updates }));
      }
    },
    [dispatch, user.id]
  );

  const addAddressData = useCallback(
    (address) => {
      dispatch(addAddress(address));
    },
    [dispatch]
  );

  const updateAddressData = useCallback(
    (address) => {
      dispatch(updateAddress(address));
    },
    [dispatch]
  );

  const removeAddressData = useCallback(
    (addressId) => {
      dispatch(removeAddress(addressId));
    },
    [dispatch]
  );

  const setDefaultAddressData = useCallback(
    (addressId) => {
      dispatch(setDefaultAddress(addressId));
    },
    [dispatch]
  );

  const fetchProfile = useCallback(
    (userId) => {
      dispatch(fetchUserProfile(userId));
    },
    [dispatch]
  );

  const fetchOrders = useCallback(
    (userId, page = 1, limit = 10) => {
      dispatch(fetchUserOrders({ userId, page, limit }));
    },
    [dispatch]
  );

  const loginUser = useCallback(
    (userData) => {
      dispatch(login(userData));
    },
    [dispatch]
  );

  const logoutUser = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  return {
    user,
    addresses,
    orders,
    coupons,
    transactions,
    isLoading,
    error,
    updateProfile: updateProfileData,
    addAddress: addAddressData,
    updateAddress: updateAddressData,
    removeAddress: removeAddressData,
    setDefaultAddress: setDefaultAddressData,
    fetchProfile,
    fetchOrders,
    login: loginUser,
    logout: logoutUser,
  };
};

// Combined App Hook
export const useApp = () => {
  const cart = useCart();
  const products = useProducts();
  const wishlist = useWishlist();
  const profile = useProfile();

  const appStatus = useSelector(selectAppStatus);
  const appErrors = useSelector(selectAppErrors);

  return {
    cart,
    products,
    wishlist,
    profile,
    appStatus,
    appErrors,
  };
};
