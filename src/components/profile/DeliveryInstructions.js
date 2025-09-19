"use client";

import { useState } from "react";

export default function DeliveryInstructions({ onClose }) {
  const [formData, setFormData] = useState({
    weekendDelivery: {
      saturday: "no",
      sunday: "no",
    },
    additionalInstructions: "",
    deliveryInstructions: "",
  });

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;

    if (name.startsWith("weekend")) {
      const day = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        weekendDelivery: {
          ...prev.weekendDelivery,
          [day]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Delivery instructions:", formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-96 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Add Delivery Instructions
          </h3>
          <button
            onClick={onClose}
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

        <div className="space-y-6">
          {/* Recipient Info */}
          <div className="space-y-2">
            <p className="font-medium text-gray-900">Ankit Soni</p>
            <p className="text-sm text-gray-600">
              43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan -
              302020
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Address Type: House</span>
              <button className="text-blue-600 hover:text-blue-800 text-sm">
                Edit
              </button>
            </div>
          </div>

          {/* Weekend Delivery */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">
              Can you receive deliveries at this address on weekends?
            </h4>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Saturdays
                </p>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="weekend.saturday"
                      value="no"
                      checked={formData.weekendDelivery.saturday === "no"}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">No</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="weekend.saturday"
                      value="yes"
                      checked={formData.weekendDelivery.saturday === "yes"}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Yes</span>
                  </label>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Sundays
                </p>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="weekend.sunday"
                      value="no"
                      checked={formData.weekendDelivery.sunday === "no"}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">No</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="weekend.sunday"
                      value="yes"
                      checked={formData.weekendDelivery.sunday === "yes"}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Yes</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Instructions */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">
              Do we need additional instructions to deliver to this address?
            </h4>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Delivery Instructions
              </label>
              <textarea
                name="deliveryInstructions"
                value={formData.deliveryInstructions}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter any specific delivery instructions..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Your instructions help us deliver your packages to your
                expectations and will be used when possible.
              </p>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save instructions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}





























