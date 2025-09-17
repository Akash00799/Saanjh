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

  // Products actions
  fetchProducts,
  fetchProductById,
  searchProducts,
  setProducts,
  setFilters,
  clearSearchResults,

  // Wishlist actions
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
  fetchWishlist,
  addToWishlistServer,
  removeFromWishlistServer,

  // Profile actions
  updateProfile,
  addAddress,
  updateAddress,
  removeAddress,
  setDefaultAddress,
  fetchUserProfile,
  updateUserProfile,
  fetchUserOrders,
} from "@/store";

// Cart Hook
export const useCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartStatus = useSelector((state) => state.cart.status);
  const cartError = useSelector((state) => state.cart.error);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const cartTotal = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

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
    cartStatus,
    cartError,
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
  const products = useSelector((state) => state.products.list);
  const currentProduct = useSelector((state) => state.products.currentProduct);
  const searchResults = useSelector((state) => state.products.searchResults);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);
  const filters = useSelector((state) => state.products.filters);
  const pagination = useSelector((state) => state.products.pagination);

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
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const status = useSelector((state) => state.wishlist.status);
  const error = useSelector((state) => state.wishlist.error);
  const count = useSelector((state) => state.wishlist.items.length);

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
      dispatch(toggleWishlist(product));
      const isInWishlist = wishlistItems.some((item) => item.id === product.id);
      if (isInWishlist) {
        dispatch(removeFromWishlistServer(product.id));
      } else {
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
  const user = useSelector((state) => state.profile.user);
  const addresses = useSelector((state) => state.profile.addresses);
  const orders = useSelector((state) => state.profile.orders);
  const coupons = useSelector((state) => state.profile.coupons);
  const transactions = useSelector((state) => state.profile.transactions);
  const isLoading = useSelector((state) => state.profile.isLoading);
  const error = useSelector((state) => state.profile.error);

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
  };
};

// Combined App Hook
export const useApp = () => {
  const cart = useCart();
  const products = useProducts();
  const wishlist = useWishlist();
  const profile = useProfile();

  const appStatus = useSelector((state) => ({
    cart: state.cart.status,
    products: state.products.status,
    wishlist: state.wishlist.status,
    profile: state.profile.isLoading ? "loading" : "idle",
  }));

  const appErrors = useSelector((state) => ({
    cart: state.cart.error,
    products: state.products.error,
    wishlist: state.wishlist.error,
    profile: state.profile.error,
  }));

  return {
    cart,
    products,
    wishlist,
    profile,
    appStatus,
    appErrors,
  };
};
