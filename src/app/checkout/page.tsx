"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ArrowLeft } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (items.length === 0) router.push("/cart");
  }, [items, router]);

  if (items.length === 0) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    router.push("/success");
  };

  return (
    <div>
      <button
        onClick={() => router.push("/cart")}
        className="flex items-center gap-1 text-amber-700 hover:text-amber-900 mb-4 transition"
      >
        <ArrowLeft size={18} /> Back to cart
      </button>

      <h1 className="text-2xl font-bold text-amber-900 mb-6">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-bold text-amber-900 mb-4">Your Details</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-amber-800 mb-1">Name</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-amber-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-amber-800 mb-1">Email</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-amber-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-amber-800 mb-1">Phone</label>
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full border border-amber-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                placeholder="+1 555-1234"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-amber-800 hover:bg-amber-900 text-white py-3 rounded-xl font-bold text-lg transition"
            >
              Place Order — ${totalPrice.toFixed(2)}
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-lg font-bold text-amber-900 mb-4">Order Summary</h2>
          <div className="bg-white rounded-xl border border-amber-200 p-4 space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-amber-800">
                  {item.name} <span className="text-amber-500">x{item.quantity}</span>
                </span>
                <span className="font-semibold text-amber-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="border-t border-amber-200 pt-3 flex justify-between font-bold text-amber-900">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
