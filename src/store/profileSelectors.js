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
export const selectWishlist = (state) => state.profile.wishlist;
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

export const selectWishlistCount = (state) => state.profile.wishlist.length;

export const selectOrdersCount = (state) => state.profile.orders.length;

export const selectTotalSpent = (state) =>
  state.profile.orders.reduce(
    (total, order) => total + order.pricing.totalAmount,
    0
  );





























