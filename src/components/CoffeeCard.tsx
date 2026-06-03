"use client";

import type { CoffeeItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function CoffeeCard({ item }: { item: CoffeeItem }) {
  const { addItem, items } = useCart();
  const inCart = items.find((i) => i.id === item.id);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-amber-200 p-5 flex flex-col">
      <div className="bg-amber-100 rounded-lg h-32 flex items-center justify-center mb-4 text-amber-400">
        <CoffeeIcon />
      </div>
      <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded self-start mb-1">
        {item.category}
      </span>
      <h3 className="text-lg font-bold text-amber-900">{item.name}</h3>
      <p className="text-sm text-amber-700 mt-1 mb-3 flex-1">{item.description}</p>
      <div className="flex items-center justify-between mt-auto">
        <span className="text-xl font-bold text-amber-900">${item.price.toFixed(2)}</span>
        <button
          onClick={() => addItem(item)}
          className="flex items-center gap-1.5 bg-amber-800 hover:bg-amber-900 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
        >
          <ShoppingCart size={16} />
          {inCart ? `Add again (${inCart.quantity})` : "Add to cart"}
        </button>
      </div>
    </div>
  );
}

function CoffeeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}
