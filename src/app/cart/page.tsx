"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Trash2, Minus, Plus, ArrowLeft } from "lucide-react";

export default function Cart() {
  const { items, updateQty, removeItem, totalPrice, totalItems } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-amber-900">Your cart is empty</h2>
        <p className="text-amber-700 mt-2">Add some coffee to get started!</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 bg-amber-800 text-white px-6 py-2 rounded-lg font-semibold hover:bg-amber-900 transition"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-1 text-amber-700 hover:text-amber-900 mb-4 transition"
      >
        <ArrowLeft size={18} /> Back to menu
      </button>

      <h1 className="text-2xl font-bold text-amber-900 mb-6">
        Your Cart ({totalItems} items)
      </h1>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-amber-200 p-4 flex items-center gap-4"
          >
            <div className="bg-amber-100 rounded-lg w-16 h-16 flex items-center justify-center text-amber-400 shrink-0">
              <CupIcon />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-amber-900">{item.name}</h3>
              <p className="text-sm text-amber-600">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQty(item.id, item.quantity - 1)}
                className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-bold text-amber-900">{item.quantity}</span>
              <button
                onClick={() => updateQty(item.id, item.quantity + 1)}
                className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition"
              >
                <Plus size={16} />
              </button>
            </div>
            <span className="font-bold text-amber-900 w-20 text-right">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-400 hover:text-red-600 transition"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-amber-200 p-5 mt-6">
        <div className="flex justify-between items-center text-lg font-bold text-amber-900">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <button
          onClick={() => router.push("/checkout")}
          className="w-full mt-4 bg-amber-800 hover:bg-amber-900 text-white py-3 rounded-xl font-bold text-lg transition"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

function CupIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}
