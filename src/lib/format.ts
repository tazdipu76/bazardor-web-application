import type { PriceChange } from "@/types/item.type";

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaDigits(
  value: number | string | null | undefined,
): string {
  if (value === null || value === undefined) return "";

  return String(value).replace(/\d/g, (digit) => BANGLA_DIGITS[Number(digit)]);
}

export function formatBanglaPrice(
  value: number | string | null | undefined,
): string {
  const digits = toBanglaDigits(value);

  return digits ? `${digits} টাকা` : "";
}

export function getPriceChangeDisplay(dir: PriceChange["dir"]) {
  switch (dir) {
    case "up":
      return {
        arrow: "▲",
        label: "বেড়েছে",
        badgeClassName: "bg-destructive/10 text-destructive",
        textClassName: "text-destructive",
      };
    case "down":
      return {
        arrow: "▼",
        label: "কমেছে",
        badgeClassName:
          "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400",
        textClassName: "text-emerald-600 dark:text-emerald-400",
      };
    default:
      return {
        arrow: "•",
        label: "অপরিবর্তিত",
        badgeClassName: "bg-muted text-muted-foreground",
        textClassName: "text-muted-foreground",
      };
  }
}
