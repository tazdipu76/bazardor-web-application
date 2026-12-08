"use client";

import { useMemo, useState } from "react";
import type { Item } from "@/types/item.type";
import ItemCard from "../home/ItemCard"; // আপনার ItemCard এর সঠিক পাথ দিন

interface CategoryProductListProps {
  items: Item[];
  categorySlug: string;
}

const toBanglaDigits = (num: number | string) => {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
};

export default function CategoryProductList({
  items,
  categorySlug,
}: CategoryProductListProps) {
  const [sortBy, setSortBy] = useState("default");

  const sortedItems = useMemo(() => {
    const cloned = [...items];
    if (sortBy === "price-asc") {
      return cloned.sort((a, b) => a.today - b.today);
    }
    if (sortBy === "price-desc") {
      return cloned.sort((a, b) => b.today - a.today);
    }
    return cloned;
  }, [items, sortBy]);

  return (
    <div className="space-y-5">
      {/* সর্ট বার */}
      <div className="flex items-center justify-end rounded-2xl border border-gray-100 bg-white px-5 py-3.5 shadow-xs">
        <div className="flex items-center gap-3">
          <label
            htmlFor="sort-select"
            className="text-sm font-medium text-gray-600"
          >
            সাজান
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="cursor-pointer rounded-lg border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 focus:border-[#047835] focus:outline-none"
          >
            <option value="default">ডিফল্ট</option>
            <option value="price-asc">দাম: কম থেকে বেশি</option>
            <option value="price-desc">দাম: বেশি থেকে কম</option>
          </select>
        </div>
      </div>

      {/* মোট পণ্যের সংখ্যা */}
      <p className="text-sm font-medium text-gray-600">
        মোট {toBanglaDigits(sortedItems.length)}টি পণ্য দেখানো হচ্ছে
      </p>

      {/* পণ্যের কার্ড গ্রিড */}
      {sortedItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sortedItems.map((item) => (
            <ItemCard
              key={item.id}
              categoryId={item.category || categorySlug}
              productId={item.id}
              nameBn={item.nameBn}
              unit={item.unit}
              image={item.image}
              today={item.today}
              change={item.change}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center shadow-xs">
          <p className="text-base font-medium text-gray-600">
            এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।
          </p>
        </div>
      )}
    </div>
  );
}