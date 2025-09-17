"use client";

import { memo, useCallback, useMemo } from "react";
import {
  useCart,
  useWishlist,
  useProducts,
  useProfile,
  useApp,
} from "@/hooks/useRedux";
import Image from "next/image";
import Link from "next/link";

// Example component showing proper Redux integration
const ReduxIntegrationExample = memo(({ product }) => {
  // Use custom hooks instead of direct useSelector/useDispatch
  const { addToCart, cartItems, cartCount, cartTotal, cartStatus } = useCart();
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    wishlistItems,
    count: wishlistCount,
  } = useWishlist();
  const { products, fetchProducts, status: productsStatus } = useProducts();
  const { user, addresses, orders } = useProfile();

  // Combined app state
  const { appStatus, appErrors } = useApp();

  // Memoized values for performance
  const isInWishlistValue = useMemo(
    () => isInWishlist(product.id),
    [isInWishlist, product.id]
  );
  const isAddingToCart = useMemo(() => cartStatus === "loading", [cartStatus]);

  // Optimized handlers
  const handleAddToCart = useCallback(() => {
    const cartItem = {
      ...product,
      selectedSize: "M",
      selectedColor: product.colors?.[0]?.name || "Default",
      quantity: 1,
    };
    addToCart(cartItem);
  }, [addToCart, product]);

  const handleToggleWishlist = useCallback(() => {
    if (isInWishlistValue) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }, [isInWishlistValue, removeFromWishlist, addToWishlist, product]);

  // Load products on mount
  const handleLoadProducts = useCallback(() => {
    fetchProducts({ category: "sarees", page: 1, limit: 12 });
  }, [fetchProducts]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Redux Integration Example</h2>

      {/* App Status */}
      <div className="mb-4 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">App Status:</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>Cart: {appStatus.cart}</div>
          <div>Products: {appStatus.products}</div>
          <div>Wishlist: {appStatus.wishlist}</div>
          <div>Profile: {appStatus.profile}</div>
        </div>
      </div>

      {/* Cart Info */}
      <div className="mb-4 p-4 bg-blue-50 rounded">
        <h3 className="font-semibold mb-2">Cart Information:</h3>
        <div className="text-sm">
          <div>Items: {cartCount}</div>
          <div>Total: ₹{cartTotal.toFixed(2)}</div>
          <div>Status: {cartStatus}</div>
        </div>
      </div>

      {/* Wishlist Info */}
      <div className="mb-4 p-4 bg-pink-50 rounded">
        <h3 className="font-semibold mb-2">Wishlist Information:</h3>
        <div className="text-sm">
          <div>Items: {wishlistCount}</div>
          <div>Is in Wishlist: {isInWishlistValue ? "Yes" : "No"}</div>
        </div>
      </div>

      {/* Product Actions */}
      <div className="mb-4 p-4 bg-green-50 rounded">
        <h3 className="font-semibold mb-2">Product Actions:</h3>
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {isAddingToCart ? "Adding..." : "Add to Cart"}
          </button>

          <button
            onClick={handleToggleWishlist}
            className={`px-4 py-2 rounded ${
              isInWishlistValue
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {isInWishlistValue ? "Remove from Wishlist" : "Add to Wishlist"}
          </button>
        </div>
      </div>

      {/* Load Products Button */}
      <div className="mb-4 p-4 bg-yellow-50 rounded">
        <h3 className="font-semibold mb-2">Products Management:</h3>
        <button
          onClick={handleLoadProducts}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
        >
          Load Products
        </button>
        <div className="text-sm mt-2">
          Status: {productsStatus} | Count: {products.length}
        </div>
      </div>

      {/* User Profile */}
      <div className="mb-4 p-4 bg-purple-50 rounded">
        <h3 className="font-semibold mb-2">User Profile:</h3>
        <div className="text-sm">
          <div>Name: {user.name || "Not logged in"}</div>
          <div>Email: {user.email || "N/A"}</div>
          <div>Addresses: {addresses.length}</div>
          <div>Orders: {orders.length}</div>
        </div>
      </div>

      {/* Error Display */}
      {Object.values(appErrors).some((error) => error) && (
        <div className="mb-4 p-4 bg-red-50 rounded">
          <h3 className="font-semibold mb-2 text-red-700">Errors:</h3>
          {Object.entries(appErrors).map(
            ([key, error]) =>
              error && (
                <div key={key} className="text-sm text-red-600">
                  {key}: {error}
                </div>
              )
          )}
        </div>
      )}
    </div>
  );
});

ReduxIntegrationExample.displayName = "ReduxIntegrationExample";

export default ReduxIntegrationExample;
