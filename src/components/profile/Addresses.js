"use client";

import { useState } from "react";
import { useProfile } from "@/hooks/useRedux";
import DeliveryInstructions from "./DeliveryInstructions";

export default function Addresses() {
  const {
    addresses: reduxAddresses,
    addAddress,
    updateAddress,
    removeAddress,
  } = useProfile();
  const [showAddForm, setShowAddForm] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Use Redux addresses if available, otherwise fallback to local data
  const [addresses, setAddresses] = useState(
    reduxAddresses && reduxAddresses.length > 0
      ? reduxAddresses
      : [
          {
            id: 1,
            name: "Ankit Soni",
            address:
              "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
            phone: "9012345678",
            isDefault: true,
          },
          {
            id: 2,
            name: "Ankit Soni",
            address:
              "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
            phone: "9012345678",
            isDefault: false,
          },
          {
            id: 3,
            name: "Ankit Soni",
            address:
              "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
            phone: "9012345678",
            isDefault: false,
          },
          {
            id: 4,
            name: "Ankit Soni",
            address:
              "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
            phone: "9012345678",
            isDefault: false,
          },
          {
            id: 5,
            name: "Ankit Soni",
            address:
              "43/112, Chitarkoot Marg, Vaishali Nagar, Jaipur, Rajasthan - 302020",
            phone: "9012345678",
            isDefault: false,
          },
        ]
  );

  const [formData, setFormData] = useState({
    name: "Ankit",
    number: "9012345678",
    pincode: "302020",
    flat: "62/112",
    area: "Vaishali Nagar",
    landmark: "Opposite mall of Jaipur",
    city: "Jaipur",
    state: "Select",
    country: "India",
    isDefault: true,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingAddress) {
      // Update existing address
      setAddresses((prev) =>
        prev.map((addr) =>
          addr.id === editingAddress.id
            ? {
                ...addr,
                ...formData,
                name: formData.name,
                phone: formData.number,
              }
            : addr
        )
      );
    } else {
      // Add new address
      const newAddress = {
        id: Date.now(),
        name: formData.name,
        address: `${formData.flat}, ${formData.area}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        phone: formData.number,
        isDefault: formData.isDefault,
      };
      setAddresses((prev) => [...prev, newAddress]);
    }
    setShowAddForm(false);
    setEditingAddress(null);
    setFormData({
      name: "",
      number: "",
      pincode: "",
      flat: "",
      area: "",
      landmark: "",
      city: "",
      state: "Select",
      country: "India",
      isDefault: false,
    });
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setFormData({
      name: address.name,
      number: address.phone,
      pincode: "302020",
      flat: "62/112",
      area: "Vaishali Nagar",
      landmark: "Opposite mall of Jaipur",
      city: "Jaipur",
      state: "Rajasthan",
      country: "India",
      isDefault: address.isDefault,
    });
    setShowAddForm(true);
  };

  const handleRemove = (id) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Addresses
        </h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="text-blue-600 hover:text-blue-800 font-medium px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm sm:text-base"
        >
          Add Address
        </button>
      </div>

      {showAddForm ? (
        <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">
            {editingAddress ? "Edit Address" : "Add Address"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number
                </label>
                <input
                  type="tel"
                  name="number"
                  value={formData.number}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Flat, House No., Building, Apartment
                </label>
                <input
                  type="text"
                  name="flat"
                  value={formData.flat}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Area, Street, Sector
                </label>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Landmark
                </label>
                <input
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Town/City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                >
                  <option value="Select">Select</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="isDefault"
                  checked={formData.isDefault}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">
                  Make this my default address
                </span>
              </label>

              <button
                type="button"
                onClick={() => setShowInstructions(true)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Delivery Instructions
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                {editingAddress ? "Update" : "Add Address"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingAddress(null);
                }}
                className="w-full sm:w-auto px-6 py-2 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Add Address Card */}
          <div
            onClick={() => setShowAddForm(true)}
            className="border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8 text-center hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition-colors"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400"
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
            </div>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Add Address
            </p>
          </div>

          {/* Existing Address Cards */}
          {addresses.map((address) => (
            <div
              key={address.id}
              className="border border-gray-200 rounded-lg p-4 sm:p-6"
            >
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
                  {address.name}
                </h3>
                {address.isDefault && (
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    Default
                  </span>
                )}
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                <p className="line-clamp-2">{address.address}</p>
                <p>{address.phone}</p>
                <button
                  onClick={() => setShowInstructions(true)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Delivery Instructions
                </button>
              </div>

              <div className="flex items-center justify-end space-x-3 sm:space-x-4 pt-3 sm:pt-4 border-t">
                <button
                  onClick={() => handleEdit(address)}
                  className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleRemove(address.id)}
                  className="text-red-600 hover:text-red-800 text-xs sm:text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delivery Instructions Modal */}
      {showInstructions && (
        <DeliveryInstructions onClose={() => setShowInstructions(false)} />
      )}
    </div>
  );
}
