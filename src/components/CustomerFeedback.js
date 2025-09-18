"use client";

import { memo } from "react";

const CustomerFeedback = memo(
  ({
    averageRating = 4.8,
    totalReviews = 0,
    ratingBreakdown = {
      5: 70,
      4: 15,
      3: 10,
      2: 3,
      1: 2,
    },
  }) => {
    // Calculate total reviews if not provided
    const totalReviewsCount =
      totalReviews ||
      Object.values(ratingBreakdown).reduce((sum, count) => sum + count, 0);

    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Customers Feedback
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Overall Rating Section */}
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">
              {averageRating}
            </div>
            <div className="flex justify-center mb-3">
              {[...Array(5)].map((_, index) => (
                <svg
                  key={index}
                  className="w-6 h-6 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <div className="text-sm text-gray-600 mb-1">Product Rating</div>
            <div className="text-xs text-gray-500">
              Based on {totalReviewsCount} reviews
            </div>
          </div>

          {/* Rating Breakdown Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="space-y-4">
              {[5, 4, 3, 2, 1].map((stars) => {
                const percentage = ratingBreakdown[stars] || 0;
                const width = `${percentage}%`;

                return (
                  <div key={stars} className="flex items-center space-x-3">
                    {/* Progress Bar */}
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all duration-300"
                          style={{ width }}
                        ></div>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, index) => (
                        <svg
                          key={index}
                          className={`w-4 h-4 ${
                            index < stars ? "text-yellow-400" : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Percentage */}
                    <div className="text-sm font-medium text-gray-700 w-12 text-right">
                      {percentage}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

CustomerFeedback.displayName = "CustomerFeedback";

export default CustomerFeedback;

