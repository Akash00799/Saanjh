"use client";

import { useState } from "react";
import Link from "next/link";
import { useProfile } from "@/hooks/useRedux";

export default function Orders({ onOrderClick }) {
  const { orders: reduxOrders } = useProfile();
  const [searchTerm, setSearchTerm] = useState("");
  const [hasOrders, setHasOrders] = useState(false); // Toggle this to show/hide orders

  // Use Redux orders if available, otherwise fallback to local data
  const orders =
    reduxOrders && reduxOrders.length > 0
      ? reduxOrders
      : [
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
          },
          {
            id: "0123456790",
            date: "April 8, 2025",
            status: "Delivered",
            statusText: "Your item has been delivered",
            product: {
              name: "Everyuth Naturals Walnut Scrub",
              price: "₹ 299.00",
              size: "100ml",
              color: "Original",
              image: "/products/scrub.jpg",
            },
          },
          {
            id: "0123456791",
            date: "April 5, 2025",
            status: "Delivered",
            statusText: "Your item has been delivered",
            product: {
              name: "Everyuth Naturals Walnut Scrub",
              price: "₹ 299.00",
              size: "100ml",
              color: "Original",
              image: "/products/scrub.jpg",
            },
          },
        ];

  if (!hasOrders) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 text-center">
        <div className="mb-6 sm:mb-8">
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 bg-gray-100 rounded-full flex items-center justify-center">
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
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            Your Past orders will appear here
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
            It looks like you haven&apos;t placed any orders yet.
          </p>
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
            Then let&apos;s get started with discovering our amazing collection
            now!
          </p>
          <Link
            href="/products"
            className="inline-block bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            View Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
          All Orders
        </h2>

        <div className="mb-4 sm:mb-6">
          <input
            type="text"
            placeholder="Search Orders"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
          />
        </div>
      </div>

      <div className="space-y-4 sm:space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-4 space-y-2 sm:space-y-0">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                  Order ID #{order.id}
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs sm:text-sm text-gray-600">
                  • {order.status} on {order.date}
                </p>
                <p className="text-xs text-gray-500">{order.statusText}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400"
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

              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 mb-1 text-sm sm:text-base line-clamp-2">
                  {order.product.name}
                </h4>
                <p className="text-base sm:text-lg font-semibold text-gray-900">
                  {order.product.price}
                </p>
                <p className="text-xs sm:text-sm text-gray-600">
                  Size: {order.product.size} Color: {order.product.color}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <button
                onClick={() => onOrderClick(order.id)}
                className="text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base"
              >
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Toggle for demo purposes */}
      <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-gray-100 rounded-lg">
        <button
          onClick={() => setHasOrders(!hasOrders)}
          className="text-xs sm:text-sm text-gray-600 hover:text-gray-800"
        >
          {hasOrders ? "Hide Orders (Demo)" : "Show Orders (Demo)"}
        </button>
      </div>
    </div>
  );
}
