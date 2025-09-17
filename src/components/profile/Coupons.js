"use client";

import { useState } from "react";
import { useProfile } from "@/hooks/useRedux";

export default function Coupons() {
  const { coupons: reduxCoupons } = useProfile();
  const [searchTerm, setSearchTerm] = useState("");

  // Use Redux coupons if available, otherwise fallback to local data
  const coupons =
    reduxCoupons && reduxCoupons.length > 0
      ? reduxCoupons
      : [
          {
            id: 1,
            title: "Welcome Discount",
            description: "Get 10% off on your first order",
            discount: "10%",
            validUntil: "2024-12-31",
            isUsed: false,
          },
          {
            id: 2,
            title: "Free Shipping",
            description: "Free delivery on orders above ₹500",
            discount: "₹100",
            validUntil: "2024-12-31",
            isUsed: true,
          },
        ];

  const filteredCoupons = coupons.filter(
    (coupon) =>
      coupon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coupon.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          My Coupons
        </h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search coupons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredCoupons.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No coupons found</p>
          </div>
        ) : (
          filteredCoupons.map((coupon) => (
            <div
              key={coupon.id}
              className={`p-4 border rounded-lg ${
                coupon.isUsed
                  ? "bg-gray-100 border-gray-300"
                  : "bg-green-50 border-green-200"
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {coupon.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {coupon.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Valid until: {coupon.validUntil}
                  </p>
                </div>
                <div className="text-right">
                  <div
                    className={`text-lg font-bold ${
                      coupon.isUsed ? "text-gray-500" : "text-green-600"
                    }`}
                  >
                    {coupon.discount}
                  </div>
                  <div
                    className={`text-xs ${
                      coupon.isUsed ? "text-gray-500" : "text-green-600"
                    }`}
                  >
                    {coupon.isUsed ? "Used" : "Available"}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
