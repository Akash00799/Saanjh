"use client";

import { useState, useEffect } from "react";
import { useCart, useProfile } from "@/hooks/useRedux";
import { useHydration } from "@/hooks/useHydration";
import Button from "@/components/Button";
import Image from "next/image";
import Link from "next/link";
import EmptyCartAnimation from "@/components/EmptyCartAnimation";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCartItems,
    cartTotal,
  } = useCart();
  const { coupons: profileCoupons } = useProfile();
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const isHydrated = useHydration();

  // Enhanced coupon data with profile integration
  const availableCoupons = [
    {
      code: "WELCOME10",
      discount: 10,
      type: "percentage",
      minOrder: 1000,
      description: "10% off on first order",
    },
    {
      code: "SAVE500",
      discount: 500,
      type: "fixed",
      minOrder: 2000,
      description: "₹500 off on orders above ₹2000",
    },
    {
      code: "FREEDEL",
      discount: 100,
      type: "delivery",
      minOrder: 500,
      description: "Free delivery on orders above ₹500",
    },
    {
      code: "EXTRA500",
      discount: 500,
      type: "fixed",
      minOrder: 1500,
      description: "Extra ₹500 off on Grocery",
    },
    ...profileCoupons.map((coupon) => ({
      code: coupon.title.split(" ")[0] || "PROFILE",
      discount: 500,
      type: "fixed",
      minOrder: 1000,
      description: coupon.description,
      fromProfile: true,
    })),
  ];

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const originalDeliveryFee = 199;
  const discountedDeliveryFee = 99;
  const deliveryFee =
    appliedCoupon?.type === "delivery" ? 0 : discountedDeliveryFee;
  const totalBeforeDiscount = subtotal + deliveryFee;

  let productDiscount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === "percentage") {
      productDiscount = Math.round((subtotal * appliedCoupon.discount) / 100);
    } else if (appliedCoupon.type === "fixed") {
      productDiscount = appliedCoupon.discount;
    }
  }

  const finalTotal = totalBeforeDiscount - productDiscount;
  const totalSavings = productDiscount + (originalDeliveryFee - deliveryFee);

  const handleQuantityChange = (
    itemId,
    newQuantity,
    selectedSize,
    selectedColor
  ) => {
    if (newQuantity < 1) {
      setShowDeleteConfirm(itemId);
    } else {
      updateQuantity(itemId, newQuantity, selectedSize, selectedColor);
    }
  };

  const handleRemoveItem = (itemId, selectedSize, selectedColor) => {
    removeFromCart(itemId, selectedSize, selectedColor);
    setShowDeleteConfirm(null);
  };

  const handleConfirmDelete = () => {
    if (showDeleteConfirm) {
      removeFromCart(
        showDeleteConfirm.id,
        showDeleteConfirm.selectedSize,
        showDeleteConfirm.selectedColor
      );
      setShowDeleteConfirm(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(null);
  };

  const handleApplyCoupon = () => {
    const coupon = availableCoupons.find(
      (c) => c.code === couponCode.toUpperCase()
    );
    if (coupon && subtotal >= coupon.minOrder) {
      setAppliedCoupon(coupon);
      setCouponCode("");
      setShowCouponModal(false);
    } else {
      if (typeof window !== "undefined") {
        alert("Invalid coupon code or minimum order amount not met");
      }
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handleClearCart = () => {
    if (
      typeof window !== "undefined" &&
      window.confirm("Are you sure you want to clear your cart?")
    ) {
      clearCartItems();
    }
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      if (typeof window !== "undefined") {
        alert("Your cart is empty!");
      }
      return;
    }
    // Here you would typically navigate to checkout
    if (typeof window !== "undefined") {
      alert("Redirecting to checkout...");
    }
  };

  // Show loading state during hydration
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading cart...</p>
        </div>
      </div>
    );
  }

  // Debug cart items
  console.log("Cart items in page:", cartItems);
  console.log(
    "Cart items details:",
    cartItems.map((item) => ({
      id: item.id,
      title: item.shortTitle || item.title,
      size: item.selectedSize,
      color: item.selectedColor,
      quantity: item.quantity,
    }))
  );

  if (cartItems.length === 0) {
    return <EmptyCartAnimation />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-4 sm:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            {cartItems.length} item(s) in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            {cartItems.map((item, index) => (
              <div
                key={`${item.id}-${item.selectedSize || "nosize"}-${
                  item.selectedColor || "nocolor"
                }-${index}`}
                className="bg-white rounded-lg shadow-sm border p-4 sm:p-6"
              >
                <div className="flex items-start space-x-3 sm:space-x-4">
                  {/* Product Image */}
                  <div className="w-20 h-24 sm:w-24 sm:h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={
                        item.images?.[0] || item.image || "/products/tee.svg"
                      }
                      alt={item.title || "Product image"}
                      width={96}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 line-clamp-2">
                      {item.shortTitle || item.title}
                    </h3>
                    {item.brand && (
                      <p className="text-xs text-gray-500 mb-1">
                        Brand: {item.brand}
                      </p>
                    )}
                    {item.description && (
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    <div className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2 space-y-1">
                      <p>Size: {item.selectedSize || "One Size"}</p>
                      {item.selectedColor && <p>Color: {item.selectedColor}</p>}
                      {item.sku && <p>SKU: {item.sku}</p>}
                    </div>
                    {item.originalPrice && item.originalPrice > item.price && (
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs sm:text-sm text-gray-400 line-through">
                          ₹{item.originalPrice}
                        </span>
                        <span className="text-xs bg-red-100 text-red-600 px-1 sm:px-2 py-1 rounded">
                          {Math.round(
                            ((item.originalPrice - item.price) /
                              item.originalPrice) *
                              100
                          )}
                          % OFF
                        </span>
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                      {/* Quantity Selector */}
                      <div className="flex items-center space-x-2">
                        <label className="text-xs sm:text-sm font-medium text-gray-700">
                          Qty:
                        </label>
                        <div className="flex items-center border border-gray-300 rounded-md">
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item.id,
                                item.quantity - 1,
                                item.selectedSize,
                                item.selectedColor
                              )
                            }
                            className="px-1 sm:px-2 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
                            disabled={item.quantity <= 1}
                          >
                            <svg
                              className="w-3 h-3 sm:w-4 sm:h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M20 12H4"
                              />
                            </svg>
                          </button>
                          <span className="px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium min-w-[2rem] sm:min-w-[3rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQuantityChange(
                                item.id,
                                item.quantity + 1,
                                item.selectedSize,
                                item.selectedColor
                              )
                            }
                            className="px-1 sm:px-2 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
                          >
                            <svg
                              className="w-3 h-3 sm:w-4 sm:h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="text-left sm:text-right">
                        <p className="text-xs sm:text-sm text-gray-600">
                          You Pay
                        </p>
                        <p className="text-lg sm:text-xl font-bold text-gray-900">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-gray-500">
                            ₹{item.price.toFixed(2)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() =>
                      setShowDeleteConfirm({
                        id: item.id,
                        selectedSize: item.selectedSize,
                        selectedColor: item.selectedColor,
                      })
                    }
                    className="text-gray-400 hover:text-red-500 transition-colors p-1 sm:p-2 cursor-pointer"
                    title="Remove item"
                  >
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            {/* Coupon Section */}
            <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6">
              <div
                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded-md transition-colors"
                onClick={() => setShowCouponModal(true)}
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-orange-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                      />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base text-gray-900 font-medium">
                    Check For Coupons
                  </span>
                </div>
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>

              {/* Applied Coupon */}
              {appliedCoupon && (
                <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-green-50 border border-green-200 rounded-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <svg
                        className="w-3 h-3 sm:w-4 sm:h-4 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-xs sm:text-sm text-green-800 font-medium">
                        Coupon Applied: {appliedCoupon.code}
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-green-600 hover:text-green-800 cursor-pointer"
                    >
                      <svg
                        className="w-3 h-3 sm:w-4 sm:h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Price Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-4 sm:p-6 sticky top-4">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6">
                Price Details
              </h3>

              <div className="space-y-3 sm:space-y-4">
                {/* Sub Total */}
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-gray-600">
                    Sub Total
                  </span>
                  <span className="text-sm sm:text-base font-medium">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                {/* Delivery Fee */}
                <div className="flex justify-between">
                  <span className="text-sm sm:text-base text-gray-600">
                    Delivery Fee
                  </span>
                  <div className="text-right">
                    {originalDeliveryFee !== deliveryFee && (
                      <span className="text-xs sm:text-sm text-gray-400 line-through mr-2">
                        ₹{originalDeliveryFee}
                      </span>
                    )}
                    <span className="text-sm sm:text-base font-medium">
                      ₹{deliveryFee}
                    </span>
                  </div>
                </div>

                {/* Total Before Discount */}
                <div className="flex justify-between border-t pt-3 sm:pt-4">
                  <span className="text-sm sm:text-base text-gray-600">
                    Total (before discount)
                  </span>
                  <span className="text-sm sm:text-base font-medium">
                    ₹{totalBeforeDiscount.toFixed(2)}
                  </span>
                </div>

                {/* Product Discount */}
                {productDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span className="text-sm sm:text-base">
                      Product Discount
                    </span>
                    <span className="text-sm sm:text-base font-medium">
                      -₹{productDiscount.toFixed(2)}
                    </span>
                  </div>
                )}

                {/* Savings Message */}
                {totalSavings > 0 && (
                  <div className="bg-green-50 p-2 sm:p-3 rounded-md">
                    <p className="text-green-800 text-xs sm:text-sm font-medium">
                      You will save ₹{totalSavings.toFixed(2)} on this order
                    </p>
                  </div>
                )}

                {/* Final Total */}
                <div className="flex justify-between text-lg sm:text-xl font-bold text-gray-900 border-t pt-3 sm:pt-4">
                  <span>Total</span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <Button
                onClick={handlePlaceOrder}
                variant="danger"
                size="lg"
                fullWidth
                className="mt-4 sm:mt-6"
              >
                Place Order
              </Button>

              {/* Clear Cart Button */}
              <Button
                onClick={handleClearCart}
                variant="secondary"
                fullWidth
                className="mt-2"
              >
                Clear Cart
              </Button>

              {/* Security Badge */}
              <div className="mt-3 sm:mt-4 text-center">
                <div className="flex items-center justify-center space-x-2 text-xs sm:text-sm text-gray-500">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-semibold">
                Available Coupons
              </h3>
              <button
                onClick={() => setShowCouponModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-2 sm:space-y-3 mb-4">
              {availableCoupons.map((coupon) => (
                <div
                  key={coupon.code}
                  className="border rounded-lg p-2 sm:p-3 hover:bg-gray-50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                    <div className="flex-1">
                      <p className="text-sm sm:text-base font-medium">
                        {coupon.code}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600">
                        {coupon.type === "percentage"
                          ? `${coupon.discount}% off`
                          : coupon.type === "delivery"
                          ? "Free Delivery"
                          : `₹${coupon.discount} off`}
                      </p>
                      <p className="text-xs text-gray-500">
                        Min. order: ₹{coupon.minOrder}
                      </p>
                    </div>
                    <Button
                      onClick={() => {
                        setCouponCode(coupon.code);
                        handleApplyCoupon();
                      }}
                      variant="danger"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <Button
                onClick={handleApplyCoupon}
                variant="danger"
                className="w-full sm:w-auto"
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base sm:text-lg font-semibold">
                Remove Item
              </h3>
              <button
                onClick={handleCancelDelete}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
              Are you sure you want to remove this item from your cart?
            </p>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Button onClick={handleCancelDelete} variant="outline" fullWidth>
                Cancel
              </Button>
              <Button onClick={handleConfirmDelete} variant="danger" fullWidth>
                Remove
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
