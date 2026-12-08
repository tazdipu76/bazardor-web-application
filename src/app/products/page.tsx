import CategoryProductList from "@/components/products/CategoryProductList";
import { Card, CardContent } from "@/components/ui/card";
import { toBanglaDigits } from "@/lib/format";
import type { Item } from "@/types/item.type";

async function getProducts(): Promise<Item[]> {
  const response = await fetch(
    "https://openapi.programming-hero.com/api/bazardor/products",
    {
      next: { revalidate: 300 },
    },
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch products. HTTP status: ${response.status}`,
    );
  }

  const products: Item[] = await response.json();

  return products;
}

export default async function ProductsPage() {
  const items = await getProducts();

  return (
    <main className="min-h-screen bg-[#f3f5f1] p-4 font-sans text-foreground sm:p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-muted p-2">
              <span className="text-4xl" role="img" aria-label="সব পণ্য">
                🛒
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-foreground">সব পণ্য</h1>

              <p className="mt-1 text-sm text-muted-foreground">
                {toBanglaDigits(items.length)}টি পণ্যের আজকের দাম ও পরিবর্তন
              </p>
            </div>
          </CardContent>
        </Card>

        <CategoryProductList items={items} categorySlug="" />
      </div>
    </main>
  );
}
