import { InfoIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatBanglaPrice,
  getPriceChangeDisplay,
  toBanglaDigits,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Item } from "@/types/item.type";

interface ProductDetailsPageProps {
  params: Promise<{ category: string; id: string }>;
}

async function getProductDetail(
  category: string,
  productId: string,
): Promise<Item | null> {
  const url = `https://openapi.programming-hero.com/api/bazardor/products?category=${encodeURIComponent(
    category,
  )}`;

  const response = await fetch(url, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products. Status: ${response.status}`);
  }

  const products: unknown = await response.json();

  if (!Array.isArray(products)) {
    throw new Error("API did not return a product array");
  }

  const product = (products as Item[]).find(
    (item) => String(item.id) === productId,
  );

  return product ?? null;
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { category, id } = await params;

  const product = await getProductDetail(category, id);

  if (!product) {
    notFound();
  }

  const changeDisplay = getPriceChangeDisplay(product.change.dir);
  const markets = product.markets ?? [];
  const minPrice = markets.length
    ? Math.min(...markets.map((market) => market.min))
    : product.today;
  const maxPrice = markets.length
    ? Math.max(...markets.map((market) => market.max))
    : product.today;
  const avgPrice = markets.length
    ? Math.round(
        markets.reduce(
          (total, market) => total + (market.min + market.max) / 2,
          0,
        ) / markets.length,
      )
    : product.today;
  const priceDiff = Math.abs(product.today - product.yesterday);

  const summaryCards = [
    {
      label: "সর্বনিম্ন দাম",
      value: minPrice,
      description: "সবচেয়ে কম দামের বাজার",
      valueClassName: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "সর্বাধিক দাম",
      value: maxPrice,
      description: "সবচেয়ে বেশি দামের বাজার",
      valueClassName: "text-destructive",
    },
    {
      label: "গড় দাম",
      value: avgPrice,
      description: `প্রতি ${product.unit}-এর হিসেবে`,
      valueClassName: "text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f6f3] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">হোম</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link
                  href={`/products/${encodeURIComponent(product.category)}`}
                >
                  {product.categoryNameBn}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.nameBn}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Card>
          <CardContent className="flex flex-col justify-between gap-6 p-5 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted text-3xl">
                <span role="img" aria-label={product.nameBn}>
                  {product.image || "🌾"}
                </span>
              </div>

              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {product.nameBn}
                </h1>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  প্রতি {product.unit} - {product.categoryNameBn}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  গতকালকের তুলনায় আজ দাম{" "}
                  <span
                    className={cn("font-semibold", changeDisplay.textClassName)}
                  >
                    {changeDisplay.label}
                  </span>{" "}
                  - {formatBanglaPrice(priceDiff)}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl bg-muted/60 px-6 py-3 text-center">
              <span className="text-xs text-muted-foreground">আজকের দাম</span>
              <span className="text-3xl font-extrabold text-foreground">
                {toBanglaDigits(product.today)}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                টাকা / {product.unit}
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "mt-1 gap-1 border-transparent",
                  changeDisplay.badgeClassName,
                )}
              >
                <span>{changeDisplay.arrow}</span>
                <span dir="ltr">{toBanglaDigits(product.change.pct)}%</span>
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>দামের সারসংক্ষেপ</CardTitle>
            <CardDescription>
              আজকের বাজারদর থেকে হিসাব করা সর্বনিম্ন, সর্বাধিক ও গড় দাম
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {summaryCards.map((card) => (
                <Card key={card.label} size="sm" className="bg-muted/30">
                  <CardContent>
                    <p className="text-xs font-medium text-muted-foreground">
                      {card.label}
                    </p>
                    <p
                      className={cn(
                        "mt-2 text-xl font-bold",
                        card.valueClassName,
                      )}
                    >
                      {formatBanglaPrice(card.value)}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>বাজারভিত্তিক আজকের দাম</CardTitle>
            <CardDescription>
              বিভিন্ন বাজারে এই পণ্যের সর্বনিম্ন ও সর্বাধিক দাম
            </CardDescription>
          </CardHeader>
          <CardContent>
            {markets.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>বাজার</TableHead>
                    <TableHead>বিভাগ</TableHead>
                    <TableHead>সর্বনিম্ন</TableHead>
                    <TableHead>সর্বাধিক</TableHead>
                    <TableHead>গড়</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {markets.map((market, index) => {
                    const marketAvg = Math.round((market.min + market.max) / 2);

                    return (
                      <TableRow key={`${market.market}-${index}`}>
                        <TableCell className="font-medium">
                          {market.market}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {market.division}
                        </TableCell>
                        <TableCell>{formatBanglaPrice(market.min)}</TableCell>
                        <TableCell>{formatBanglaPrice(market.max)}</TableCell>
                        <TableCell className="font-medium">
                          {formatBanglaPrice(market.avg ?? marketAvg)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            ) : (
              <Alert>
                <InfoIcon />
                <AlertTitle>কোনো তথ্য পাওয়া যায়নি</AlertTitle>
                <AlertDescription>
                  এই পণ্যের বাজারভিত্তিক তথ্য পাওয়া যায়নি।
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
