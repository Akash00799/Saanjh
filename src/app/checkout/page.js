"use client";

import { useSelector } from "react-redux";
import Button from "@/components/Button";

export default function CheckoutPage() {
  const items = useSelector((s) => s.cart.items);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold mb-6">Checkout</h1>
      <div className="space-y-4">
        {items.map((i) => (
          <div
            key={i.id}
            className="flex items-center justify-between border rounded-md p-3"
          >
            <div>
              <div className="font-medium">{i.title}</div>
              <div className="text-sm text-black/70 dark:text-white/70">
                Qty: {i.quantity}
              </div>
            </div>
            <div className="font-medium">₹{i.price * i.quantity}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg font-semibold">Total: ₹{total}</div>
        <Button variant="danger" size="lg">
          Place Order
        </Button>
      </div>
    </div>
  );
}
