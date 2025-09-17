import { createSelector } from "@reduxjs/toolkit";

// Cart Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartStatus = (state) => state.cart.status;
export const selectCartError = (state) => state.cart.error;
export const selectCartLastUpdated = (state) => state.cart.lastUpdated;
export const selectCartIsSyncing = (state) => state.cart.isSyncing;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0)
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0)
);

export const selectCartSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0)
);

export const selectCartTax = createSelector(
  [selectCartSubtotal],
  (subtotal) => Math.round(subtotal * 0.18) // 18% GST
);

export const selectCartGrandTotal = createSelector(
  [selectCartSubtotal, selectCartTax],
  (subtotal, tax) => subtotal + tax
);

// Products Selectors
export const selectProducts = (state) => state.products.list;
export const selectCurrentProduct = (state) => state.products.currentProduct;
export const selectSearchResults = (state) => state.products.searchResults;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;
export const selectProductsFilters = (state) => state.products.filters;
export const selectProductsPagination = (state) => state.products.pagination;

export const makeSelectProductById = () =>
  createSelector([selectProducts, (_, id) => id], (list, id) =>
    list.find((p) => p.id === id)
  );

export const selectProductsByCategory = createSelector(
  [selectProducts, (_, category) => category],
  (products, category) => products.filter((p) => p.category === category)
);

export const selectProductsByBrand = createSelector(
  [selectProducts, (_, brand) => brand],
  (products, brand) => products.filter((p) => p.brand === brand)
);

export const selectFilteredProducts = createSelector(
  [selectProducts, selectProductsFilters],
  (products, filters) => {
    return products.filter((product) => {
      if (filters.category && product.category !== filters.category)
        return false;
      if (filters.brand && product.brand !== filters.brand) return false;
      if (filters.minPrice && product.price < filters.minPrice) return false;
      if (filters.maxPrice && product.price > filters.maxPrice) return false;
      if (filters.rating && product.rating < filters.rating) return false;
      return true;
    });
  }
);

// Wishlist Selectors
export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectWishlistStatus = (state) => state.wishlist.status;
export const selectWishlistError = (state) => state.wishlist.error;
export const selectWishlistLastUpdated = (state) => state.wishlist.lastUpdated;
export const selectWishlistIsSyncing = (state) => state.wishlist.isSyncing;

export const selectIsInWishlist = (productId) => (state) =>
  state.wishlist.items.some((item) => item.id === productId);

// Profile Selectors
export const selectUser = (state) => state.profile.user;
export const selectAddresses = (state) => state.profile.addresses;
export const selectDefaultAddress = (state) =>
  state.profile.addresses.find((addr) => addr.isDefault);
export const selectOrders = (state) => state.profile.orders;
export const selectOrderById = (state, orderId) =>
  state.profile.orders.find((order) => order.id === orderId);
export const selectCoupons = (state) => state.profile.coupons;
export const selectTransactions = (state) => state.profile.transactions;
export const selectProfileWishlist = (state) => state.profile.wishlist;
export const selectProfileLoading = (state) => state.profile.isLoading;
export const selectProfileError = (state) => state.profile.error;

// Computed selectors
export const selectOrdersByStatus = (state, status) =>
  state.profile.orders.filter((order) => order.status === status);

export const selectTransactionsByType = (state, type) =>
  state.profile.transactions.filter((transaction) => transaction.type === type);

export const selectActiveCoupons = (state) =>
  state.profile.coupons.filter((coupon) => {
    const validTill = new Date(coupon.validTill.split(" ").slice(-3).join(" "));
    return validTill > new Date();
  });

export const selectProfileWishlistCount = (state) =>
  state.profile.wishlist.length;

export const selectOrdersCount = (state) => state.profile.orders.length;

export const selectTotalSpent = (state) =>
  state.profile.orders.reduce(
    (total, order) => total + order.pricing.totalAmount,
    0
  );

// Combined Selectors
export const selectAppStatus = createSelector(
  [selectCartStatus, selectProductsStatus, selectWishlistStatus],
  (cartStatus, productsStatus, wishlistStatus) => ({
    cart: cartStatus,
    products: productsStatus,
    wishlist: wishlistStatus,
  })
);

export const selectAppErrors = createSelector(
  [
    selectCartError,
    selectProductsError,
    selectWishlistError,
    selectProfileError,
  ],
  (cartError, productsError, wishlistError, profileError) => ({
    cart: cartError,
    products: productsError,
    wishlist: wishlistError,
    profile: profileError,
  })
);
