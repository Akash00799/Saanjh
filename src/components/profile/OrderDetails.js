"use client";

import { useState } from "react";
import Link from "next/link";

export default function OrderDetails({ orderId, onBack }) {
  const [showTracking, setShowTracking] = useState(false);

  const orderData = {
    id: orderId || "0123456789",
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
    tracking: [
      { status: "Order Confirmed", date: "May 20", completed: true },
      { status: "Delivered", date: "Sunday May 27", completed: true },
    ],
    returnPolicy: "Return policy valid till Jun 01",
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>Back to Orders</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Order Summary */}
        <div className="lg:col-span-1 space-y-6">
          {/* Download Invoice */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span className="font-medium text-gray-900">
                Download Invoice
              </span>
            </div>
          </div>

          {/* Shipping Details */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Shipping Details
            </h3>
            <div className="space-y-2 text-sm">
              <p className="font-medium">{orderData.shipping.name}</p>
              <p className="text-gray-600">{orderData.shipping.address}</p>
              <p className="text-gray-600">{orderData.shipping.phone}</p>
            </div>
          </div>

          {/* Price Details */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Price Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>List Price:</span>
                <span>₹ {orderData.pricing.listPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Selling Price:</span>
                <span>₹ {orderData.pricing.sellingPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Extra Discount:</span>
                <span>
                  -₹ {orderData.pricing.extraDiscount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Special Price:</span>
                <span>₹ {orderData.pricing.specialPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge:</span>
                <span>₹ {orderData.pricing.deliveryCharge}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                <span>Total Amount:</span>
                <span>₹ {orderData.pricing.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Product Details */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              Order ID #{orderData.id}
            </h3>

            {/* Product Info */}
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-24 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-2">
                  {orderData.product.name}
                </h4>
                <p className="text-lg font-semibold text-gray-900 mb-2">
                  {orderData.product.price}
                </p>
                <p className="text-sm text-gray-600">
                  Size: {orderData.product.size} Color:{" "}
                  {orderData.product.color}
                </p>
              </div>
            </div>

            {/* Order Status */}
            <div className="space-y-4 mb-6">
              {orderData.tracking.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      item.completed ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    {item.completed && (
                      <svg
                        className="w-4 h-4 text-white"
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
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {item.status}, {item.date}
                    </p>
                  </div>
                </div>
              ))}

              <button
                onClick={() => setShowTracking(!showTracking)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                See all updates →
              </button>
            </div>

            {/* Return Policy */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">
                Return policy valid till {orderData.returnPolicy}
              </p>
              <button className="text-blue-600 hover:text-blue-800 text-sm">
                Know more
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4 pt-4 border-t">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                <span>Return</span>
              </button>

              <div className="w-px h-6 bg-gray-300"></div>

              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
                <span>Add Review</span>
              </button>

              <div className="w-px h-6 bg-gray-300"></div>

              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span>Chat with us</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tracking Modal */}
      {showTracking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Order Tracking</h3>
              <button
                onClick={() => setShowTracking(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg
                  className="w-6 h-6"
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

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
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
                </div>
                <div>
                  <p className="font-medium">Order Confirmed</p>
                  <p className="text-sm text-gray-600">
                    Sun, 15th Jun 25 - 7:07pm
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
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
                </div>
                <div>
                  <p className="font-medium">Shipped</p>
                  <p className="text-sm text-gray-600">
                    Mon, 16th Jun 25 - 9:30pm
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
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
                </div>
                <div>
                  <p className="font-medium">Out for Delivery</p>
                  <p className="text-sm text-gray-600">
                    Wed, 18th Jun 25 - 10:00pm
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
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
                </div>
                <div>
                  <p className="font-medium">Delivered</p>
                  <p className="text-sm text-gray-600">
                    Wed, 18th Jun 25 - 1:10pm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}













