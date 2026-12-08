import Link from "next/link";

export interface ItemCardProps {
  categoryId: string;
  productId: string | number;
  nameBn: string;
  unit: string;
  image: string;
  today: number;
  change: {
    dir: "up" | "down" | "flat";
    pct: number;
  };
}

const toBanglaDigits = (num: number | string) => {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (digit) => banglaDigits[Number(digit)]);
};

export default function ItemCard({
  categoryId,
  productId,
  nameBn,
  unit,
  image,
  today,
  change,
}: ItemCardProps) {
  const isUp = change.dir === "up";
  const isDown = change.dir === "down";

  const badgeColor = isUp
    ? "bg-red-50 text-red-600"
    : isDown
      ? "bg-emerald-50 text-emerald-600"
      : "bg-gray-100 text-gray-600";

  const arrowSymbol = isUp ? "▲" : isDown ? "▼" : "—";

  return (
    <Link
      href={`/products/${categoryId}/${productId}`}
      className="block w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-xs transition-all hover:border-gray-200 hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
          <span className="text-3xl" role="img" aria-label={nameBn}>
            {image}
          </span>
        </div>

        <div className="flex flex-col">
          <h3 className="text-lg font-bold text-gray-900">{nameBn}</h3>
          <span className="text-xs text-gray-500">প্রতি {unit}</span>
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between pt-2">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">আজকের দাম</span>

          <div className="mt-0.5 flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              {toBanglaDigits(today)}
            </span>
            <span className="text-xs font-medium text-gray-600">টাকা</span>
          </div>
        </div>

        <div
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeColor}`}
        >
          <span>{arrowSymbol}</span>
          <span>{toBanglaDigits(Math.abs(change.pct).toFixed(1))}%</span>
        </div>
      </div>
    </Link>
  );
}