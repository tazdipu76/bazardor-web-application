"use client";

import { useMemo, useState } from "react";
import ItemCard from "@/components/home/ItemCard";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toBanglaDigits } from "@/lib/format";
import type { Item } from "@/types/item.type";

interface CategoryProductListProps {
  items: Item[];
  categorySlug: string;
}

const SORT_OPTIONS = [
  { value: "default", label: "ডিফল্ট" },
  { value: "price-asc", label: "দাম: কম থেকে বেশি" },
  { value: "price-desc", label: "দাম: বেশি থেকে কম" },
] as const;

export default function CategoryProductList({
  items,
  categorySlug,
}: CategoryProductListProps) {
  const [sortBy, setSortBy] = useState<string>("default");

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
      <Card>
        <CardContent className="flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-muted-foreground">
            মোট {toBanglaDigits(sortedItems.length)}টি পণ্য দেখানো হচ্ছে
          </p>

          <div className="flex items-center gap-3">
            <Label
              htmlFor="sort-products"
              className="text-sm font-medium text-muted-foreground"
            >
              সাজান
            </Label>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger id="sort-products" className="w-[190px]">
                <SelectValue placeholder="ডিফল্ট" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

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
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-base font-medium text-muted-foreground">
              এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
