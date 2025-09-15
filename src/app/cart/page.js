"use client";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, setQuantity, clearCart, addItem } from "@/store/cartSlice";
import Button from "@/components/Button";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((s) => s.cart.items);
  const profileCoupons = useSelector((s) => s.profile.coupons);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponCode, setCouponCode] = useState("");
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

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

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      setShowDeleteConfirm(itemId);
    } else {
      dispatch(setQuantity({ id: itemId, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
    setShowDeleteConfirm(null);
  };

  const handleConfirmDelete = (itemId) => {
    dispatch(removeItem(itemId));
    setShowDeleteConfirm(null);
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
      alert("Invalid coupon code or minimum order amount not met");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      dispatch(clearCart());
    }
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // Here you would typically navigate to checkout
    alert("Redirecting to checkout...");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
          <div className="text-center">
            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 bg-gray-200 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                />
              </svg>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              Your cart is empty
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
              Add some products to continue shopping
            </p>
            <Link href="/products">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg text-sm sm:text-base">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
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
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-sm border p-4 sm:p-6"
              >
                <div className="flex items-start space-x-3 sm:space-x-4">
                  {/* Product Image */}
                  <div className="w-20 h-24 sm:w-24 sm:h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image || "/products/tee.svg"}
                      alt={item.title}
                      width={96}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">
                      {item.size || "One Size"}
                    </p>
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
                              handleQuantityChange(item.id, item.quantity - 1)
                            }
                            className="px-1 sm:px-2 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100"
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
                              handleQuantityChange(item.id, item.quantity + 1)
                            }
                            className="px-1 sm:px-2 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100"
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
                    onClick={() => setShowDeleteConfirm(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1 sm:p-2"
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
                      className="text-green-600 hover:text-green-800"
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
                className="w-full bg-red-600 hover:bg-red-700 text-white py-2 sm:py-3 rounded-lg font-semibold mt-4 sm:mt-6 text-sm sm:text-base"
              >
                Place Order
              </Button>

              {/* Clear Cart Button */}
              <Button
                onClick={handleClearCart}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg font-medium mt-2 text-sm sm:text-base"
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
                className="text-gray-400 hover:text-gray-600"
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
                    <button
                      onClick={() => {
                        setCouponCode(coupon.code);
                        handleApplyCoupon();
                      }}
                      className="bg-red-600 text-white px-3 py-1 rounded text-xs sm:text-sm hover:bg-red-700 w-full sm:w-auto"
                    >
                      Apply
                    </button>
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
              <button
                onClick={handleApplyCoupon}
                className="bg-red-600 text-white px-4 py-2 rounded-md text-sm hover:bg-red-700 w-full sm:w-auto"
              >
                Apply
              </button>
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
                className="text-gray-400 hover:text-gray-600"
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
              <button
                onClick={handleCancelDelete}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={() => handleConfirmDelete(showDeleteConfirm)}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors text-sm sm:text-base"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
