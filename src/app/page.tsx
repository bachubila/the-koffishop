"use client";

import { useState } from "react";
import { menu, type CoffeeItem } from "@/data/menu";
import CoffeeCard from "@/components/CoffeeCard";

const categories = ["All", ...new Set(menu.map((m) => m.category))];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered: CoffeeItem[] =
    activeCategory === "All"
      ? menu
      : menu.filter((m) => m.category === activeCategory);

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-amber-900">Our Menu</h1>
        <p className="text-amber-700 mt-1">Handcrafted coffee, made fresh</p>
      </div>

      <div className="flex gap-2 justify-center mb-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
              activeCategory === cat
                ? "bg-amber-800 text-white"
                : "bg-white text-amber-800 border border-amber-300 hover:bg-amber-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <CoffeeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
