"use client";

import { useState } from "react";

export default function TransactionHistory() {
  const [activeTab, setActiveTab] = useState("all");
  const [hasTransactions, setHasTransactions] = useState(true); // Toggle for demo

  const transactions = [
    {
      id: 1,
      description: "Paid on My Ace Bazar",
      location: "My Ace Bazar Balance, UP",
      date: "20 May, 2025 5:35 PM",
      amount: -1000,
      type: "debit",
    },
    {
      id: 2,
      description: "Paid on My Ace Bazar",
      location: "My Ace Bazar Balance, UP",
      date: "20 May, 2025 5:35 PM",
      amount: 1000,
      type: "credit",
    },
    {
      id: 3,
      description: "Paid on My Ace Bazar",
      location: "My Ace Bazar Balance, UP",
      date: "20 May, 2025 5:35 PM",
      amount: -1000,
      type: "debit",
    },
    {
      id: 4,
      description: "Paid on My Ace Bazar",
      location: "My Ace Bazar Balance, UP",
      date: "20 May, 2025 5:35 PM",
      amount: -1000,
      type: "debit",
    },
    {
      id: 5,
      description: "Paid on My Ace Bazar",
      location: "My Ace Bazar Balance, UP",
      date: "20 May, 2025 5:35 PM",
      amount: 1000,
      type: "credit",
    },
  ];

  const filteredTransactions =
    activeTab === "all"
      ? transactions
      : transactions.filter((t) => t.type === "debit");

  if (!hasTransactions) {
    return (
      <div className="p-8 text-center">
        <div className="mb-8">
          <div className="w-64 h-64 mx-auto mb-6 relative">
            {/* Person with laptop illustration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center relative">
                {/* Person */}
                <div className="w-32 h-32 bg-gray-300 rounded-full relative">
                  {/* Head */}
                  <div className="w-16 h-16 bg-gray-400 rounded-full absolute -top-8 left-1/2 transform -translate-x-1/2"></div>
                  {/* Glasses */}
                  <div className="w-12 h-6 bg-gray-500 rounded-full absolute -top-6 left-1/2 transform -translate-x-1/2"></div>
                  {/* Body */}
                  <div className="w-20 h-16 bg-gray-400 rounded-lg absolute top-4 left-1/2 transform -translate-x-1/2"></div>
                  {/* Arms */}
                  <div className="w-4 h-12 bg-gray-400 rounded-full absolute top-6 -left-2"></div>
                  <div className="w-4 h-12 bg-gray-400 rounded-full absolute top-6 -right-2"></div>
                </div>

                {/* Laptop */}
                <div className="w-20 h-12 bg-gray-600 rounded-lg absolute top-8 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-8 bg-gray-800 rounded absolute top-1 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                    <span className="text-white text-xs">No Transactions</span>
                  </div>
                </div>

                {/* Piggy bank */}
                <div className="w-8 h-8 bg-orange-400 rounded-full absolute top-12 left-1/2 transform -translate-x-1/2"></div>

                {/* Checkmark */}
                <div className="w-6 h-6 bg-green-500 rounded-full absolute -top-4 right-4 flex items-center justify-center">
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

                {/* Arrows */}
                <div className="absolute -top-2 left-4 w-4 h-4 bg-orange-400 transform rotate-45"></div>
                <div className="absolute -top-2 right-4 w-4 h-4 bg-orange-400 transform rotate-45"></div>
                <div className="absolute top-2 left-2 w-3 h-3 bg-orange-400 transform rotate-45"></div>
                <div className="absolute top-2 right-2 w-3 h-3 bg-orange-400 transform rotate-45"></div>
              </div>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            There is no transaction yet
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Transaction History
      </h2>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === "all"
              ? "bg-gray-100 text-gray-900"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveTab("refunds")}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === "refunds"
              ? "bg-gray-100 text-gray-900"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Refunds
        </button>
      </div>

      {/* Transaction List */}
      <div className="space-y-4">
        {filteredTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            {/* Icon */}
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">1</span>
            </div>

            {/* Transaction Details */}
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">
                {transaction.description}
              </h3>
              <p className="text-sm text-gray-600">{transaction.location}</p>
              <p className="text-sm text-gray-500">{transaction.date}</p>
            </div>

            {/* Amount */}
            <div className="text-right">
              <span
                className={`text-lg font-semibold ${
                  transaction.type === "credit"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {transaction.type === "credit" ? "+" : ""}₹
                {Math.abs(transaction.amount).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Toggle for demo purposes */}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <button
          onClick={() => setHasTransactions(!hasTransactions)}
          className="text-sm text-gray-600 hover:text-gray-800"
        >
          {hasTransactions
            ? "Hide Transactions (Demo)"
            : "Show Transactions (Demo)"}
        </button>
      </div>
    </div>
  );
}













