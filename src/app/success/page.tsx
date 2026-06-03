"use client";

import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function Success() {
  const router = useRouter();

  return (
    <div className="text-center py-20">
      <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
      <h1 className="text-3xl font-bold text-amber-900">Order Placed!</h1>
      <p className="text-amber-700 mt-2 text-lg">
        Your coffee is being prepared. Thank you for choosing The KoffiShop!
      </p>
      <button
        onClick={() => router.push("/")}
        className="mt-6 bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 rounded-xl font-bold text-lg transition"
      >
        Order Again
      </button>
    </div>
  );
}
