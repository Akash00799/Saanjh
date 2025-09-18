"use client";

import { memo } from "react";

const DeliveryReturnInfo = memo(() => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-6 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Free Delivery Section */}
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-[#8B4513] rounded-full flex items-center justify-center">
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zM17 12h-3V8h3l2 4z" />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Free Delivery
          </h3>
          <p className="text-sm text-gray-600">
            Enter your{" "}
            <span className="underline cursor-pointer text-[#8B4513] hover:text-[#6B3410] transition-colors hover:bg-[#8B4513]/5 px-1 py-0.5 rounded">
              Postal code for Delivery Availability
            </span>
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gray-200"></div>

      {/* Return Delivery Section */}
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-[#8B4513] rounded-full flex items-center justify-center">
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7ZM9 3V4H15V3H9ZM7 6V19H17V6H7Z" />
              <path d="M9 8V17H11V8H9ZM13 8V17H15V8H13Z" />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Return Delivery
          </h3>
          <p className="text-sm text-gray-600">
            Free 30 days Delivery Return.{" "}
            <span className="underline cursor-pointer text-[#8B4513] hover:text-[#6B3410] transition-colors hover:bg-[#8B4513]/5 px-1 py-0.5 rounded">
              Details
            </span>
          </p>
        </div>
      </div>
    </div>
  );
});

DeliveryReturnInfo.displayName = "DeliveryReturnInfo";

export default DeliveryReturnInfo;
