"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useRedux";
import ProfileEdit from "@/components/profile/ProfileEdit";
import Orders from "@/components/profile/Orders";
import OrderDetails from "@/components/profile/OrderDetails";
import Addresses from "@/components/profile/Addresses";
import Coupons from "@/components/profile/Coupons";
import TransactionHistory from "@/components/profile/TransactionHistory";

export default function ProfilePage() {
  const router = useRouter();
  const { user, orders, addresses, coupons, transactions } = useProfile();
  const [activeTab, setActiveTab] = useState("profile");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const handleLogout = () => {
    // Clear any stored user data
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");

    // Navigate to login page
    router.push("/login");
  };

  const navigationItems = [
    { id: "profile", label: "Profile", icon: "👤" },
    { id: "orders", label: "Orders", icon: "🛍️" },
    { id: "wishlist", label: "Wishlist", icon: "❤️" },
    { id: "addresses", label: "Addresses", icon: "📍" },
    { id: "coupons", label: "Coupons", icon: "🏷️" },
    { id: "transactions", label: "Transaction History", icon: "📄" },
    { id: "logout", label: "Logout", icon: "🚪" },
    { id: "delete", label: "Delete Account", icon: "🗑️" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileEdit />;
      case "orders":
        return <Orders onOrderClick={setSelectedOrderId} />;
      case "order-details":
        return (
          <OrderDetails
            orderId={selectedOrderId}
            onBack={() => setActiveTab("orders")}
          />
        );
      case "addresses":
        return <Addresses />;
      case "coupons":
        return <Coupons />;
      case "transactions":
        return <TransactionHistory />;
      default:
        return <ProfileEdit />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <nav className="inline-flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium">
            <Link href="/" className="text-gray-700 hover:text-gray-900">
              Home
            </Link>
            <span className="text-gray-700">›</span>
            <Link href="/login" className="text-gray-700 hover:text-gray-900">
              Login
            </Link>
            <span className="text-gray-700">›</span>
            <span className="text-gray-900">My Profile</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Left Sidebar - Mobile: Horizontal scroll, Desktop: Vertical */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
              {/* User Name */}
              <div className="bg-gray-100 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900">
                  Shreya Sharma
                </h2>
              </div>

              {/* Navigation - Mobile: Horizontal scroll */}
              <div className="lg:block">
                <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
                  {navigationItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.id === "logout") {
                          handleLogout();
                        } else {
                          setActiveTab(item.id);
                        }
                      }}
                      className={`flex-shrink-0 lg:w-full flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg text-left transition-colors whitespace-nowrap ${
                        activeTab === item.id
                          ? "bg-orange-100 text-orange-600"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-base lg:text-lg">{item.icon}</span>
                      <span className="text-sm lg:text-base font-medium">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
