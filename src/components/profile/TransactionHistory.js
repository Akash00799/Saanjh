"use client";

import { useState } from "react";
import { useProfile } from "@/hooks/useRedux";

export default function TransactionHistory() {
  const { transactions: reduxTransactions } = useProfile();
  const [searchTerm, setSearchTerm] = useState("");

  // Use Redux transactions if available, otherwise fallback to local data
  const transactions =
    reduxTransactions && reduxTransactions.length > 0
      ? reduxTransactions
      : [
          {
            id: 1,
            date: "2024-01-15",
            type: "Payment",
            amount: 1500,
            status: "Completed",
            description: "Order #12345 payment",
          },
          {
            id: 2,
            date: "2024-01-10",
            type: "Refund",
            amount: -500,
            status: "Completed",
            description: "Order #12340 refund",
          },
        ];

  const filteredTransactions = transactions.filter(
    (transaction) =>
      transaction.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Transaction History
        </h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="p-4 border border-gray-200 rounded-lg bg-white"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {transaction.description}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Type: {transaction.type} | Status: {transaction.status}
                  </p>
                </div>
                <div className="text-right">
                  <div
                    className={`text-lg font-bold ${
                      transaction.amount > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {transaction.amount > 0 ? "+" : ""}₹
                    {Math.abs(transaction.amount)}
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
