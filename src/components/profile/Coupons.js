"use client";

import { useState } from "react";

export default function Coupons() {
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  const coupons = [
    {
      id: 1,
      title: "Extra ₹ 500 Off on Grocery",
      description:
        "Extra ₹ 500 Off on Grocery [Valid till: 11:59 PM, 30 April]",
      validTill: "Valid till 30 April, 2025",
      offer: "10% upto100 off on Baby Care",
      benefits: "10% upto100 off on Baby Care",
      duration: "1st to 31st August 2005",
    },
    {
      id: 2,
      title: "Beauty Products Extra 20% Off",
      description:
        "Beauty Products Extra 20% OFF [Valid till: 11:59 PM, 30 April]",
      validTill: "Valid till 30 April, 2025",
      offer: "20% off on all beauty products",
      benefits: "Save up to ₹2000 on beauty essentials",
      duration: "1st to 31st August 2005",
    },
    {
      id: 3,
      title: "Extra 30% Off",
      description: "Extra 30% Off [Valid till: 11:59 PM, 30 April]",
      validTill: "Valid till 30 April, 2025",
      offer: "30% off on all items",
      benefits: "Maximum discount of ₹5000",
      duration: "1st to 31st August 2005",
    },
    {
      id: 4,
      title: "Extra ₹ 500 Off on Grocery",
      description:
        "Extra ₹ 500 Off on Grocery [Valid till: 11:59 PM, 30 April]",
      validTill: "Valid till 30 April, 2025",
      offer: "₹500 off on grocery orders above ₹2000",
      benefits: "Free delivery on grocery orders",
      duration: "1st to 31st August 2005",
    },
    {
      id: 5,
      title: "Beauty Products Extra 20% Off",
      description:
        "Beauty Products Extra 20% OFF [Valid till: 11:59 PM, 30 April]",
      validTill: "Valid till 30 April, 2025",
      offer: "20% off on all beauty products",
      benefits: "Save up to ₹2000 on beauty essentials",
      duration: "1st to 31st August 2005",
    },
  ];

  const handleCouponClick = (coupon) => {
    setSelectedCoupon(coupon);
    setShowCouponModal(true);
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Available Coupons
      </h2>

      <div className="space-y-4">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {coupon.title}
                </h3>
                <p className="text-gray-600 mb-2">{coupon.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {coupon.validTill}
                  </span>
                  <button
                    onClick={() => handleCouponClick(coupon)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    View T&C
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon Details Modal */}
      {showCouponModal && selectedCoupon && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                What is the offer?
              </h3>
              <button
                onClick={() => setShowCouponModal(false)}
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
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  What is the offer?
                </h4>
                <p className="text-gray-600">{selectedCoupon.offer}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  What are the offer Benefits?
                </h4>
                <p className="text-gray-600">{selectedCoupon.benefits}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  What is the offer Duration?
                </h4>
                <p className="text-gray-600">{selectedCoupon.duration}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  What is the offer Duration?
                </h4>
                <p className="text-gray-600">{selectedCoupon.duration}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  What is the offer Duration?
                </h4>
                <p className="text-gray-600">{selectedCoupon.duration}</p>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowCouponModal(false)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}













