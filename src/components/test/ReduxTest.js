"use client";

import {
  useCart,
  useWishlist,
  useProducts,
  useProfile,
} from "@/hooks/useRedux";

export default function ReduxTest() {
  const { cartItems, cartCount, cartTotal } = useCart();
  const { wishlistItems, count: wishlistCount } = useWishlist();
  const { products } = useProducts();
  const { user } = useProfile();

  return (
    <div className="p-4 bg-gray-100 rounded">
      <h2 className="text-xl font-bold mb-4">Redux Test</h2>
      <div className="space-y-2">
        <div>Cart Items: {cartCount}</div>
        <div>Cart Total: ₹{cartTotal}</div>
        <div>Wishlist Items: {wishlistCount}</div>
        <div>Products: {products.length}</div>
        <div>User: {user.name || "Not logged in"}</div>
      </div>
    </div>
  );
}
