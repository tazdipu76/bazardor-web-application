export interface PriceChange {
  dir: "up" | "down" | "flat";
  pct: number;
}

export interface Market {
  market: string;
  division: string;
  min: number;
  max: number;
  avg?: number;
}

export interface Item {
  id: number;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon: string;
  unit: string;
  image: string;
  today: number;
  yesterday: number;
  lastWeek: number;
  lastMonth: number;
  change: PriceChange;
  markets: Market[];
}

export type ProductDetail = Item;

export interface Category {
  id?: string | number;
  _id?: string;
  slug?: string;
  name?: string;
  nameBn?: string;
  bn_name?: string;
  title?: string;
  icon?: string;
  image?: string;
  category?: string;
}
