
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ProductSkeleton = () => {
  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-3 p-3">
        {/* Product Image */}
        <Skeleton className="h-44 w-full rounded-xl" />

        {/* Product Name */}
        <Skeleton className="h-5 w-3/4" />

        {/* Product Unit */}
        <Skeleton className="h-4 w-1/3" />

        {/* Product Price */}
        <Skeleton className="h-6 w-1/2" />

        {/* Price Change */}
        <Skeleton className="h-4 w-1/3" />
      </CardContent>
    </Card>
  );
};

const ProductGridSkeleton = ({ count = 6 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <ProductSkeleton key={(index)} />
      ))}
    </div>
  );
};

const Loading = () => {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 animate-pulse">
      {/* Banner Section Skeleton */}
      <section className="mb-10">
        <Skeleton className="h-56 w-full rounded-2xl sm:h-72 lg:h-80" />
      </section>

      {/* Products Section */}
      <section id="products" className="mt-10 space-y-12">
        {/* Price Increased Products */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-8 w-72 max-w-full" />
          </div>

          <ProductGridSkeleton count={6} />
        </div>

        {/* Price Decreased Products */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-8 w-72 max-w-full" />
          </div>

          <ProductGridSkeleton count={6} />
        </div>

        {/* All Products */}
        <div>
          <div className="mb-6 flex flex-col gap-2">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-4 w-48" />
          </div>

          <ProductGridSkeleton count={12} />
        </div>
      </section>
    </main>
  );
};

export default Loading;
