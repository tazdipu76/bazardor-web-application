import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getPriceChangeDisplay, toBanglaDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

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

export default function ItemCard({
  categoryId,
  productId,
  nameBn,
  unit,
  image,
  today,
  change,
}: ItemCardProps) {
  const changeDisplay = getPriceChangeDisplay(change.dir);

  return (
    <Link
      href={`/products/${encodeURIComponent(categoryId)}/${encodeURIComponent(
        String(productId),
      )}`}
      className="block w-full"
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="p-4 sm:p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-muted p-2">
              <span className="text-4xl" role="img" aria-label={nameBn}>
                {image}
              </span>
            </div>

            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-foreground">{nameBn}</h3>
              <span className="text-sm text-muted-foreground">প্রতি {unit}</span>
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between border-t pt-4">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">আজকের দাম</span>

              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-foreground">
                  {toBanglaDigits(today)}
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  টাকা
                </span>
              </div>
            </div>

            <Badge
              variant="outline"
              className={cn(
                "gap-1 border-transparent px-2.5 py-1",
                changeDisplay.badgeClassName,
              )}
            >
              <span>{changeDisplay.arrow}</span>
              <span dir="ltr">{toBanglaDigits(change.pct)}%</span>
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
