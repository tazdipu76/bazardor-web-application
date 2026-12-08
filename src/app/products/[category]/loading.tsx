
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <main className="min-h-screen bg-[#f3f5f1] p-4 font-sans text-foreground sm:p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Category Header Skeleton */}
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <Skeleton className="h-16 w-16 shrink-0 rounded-full" />

            <div className="flex flex-col gap-2">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>
          </CardContent>
        </Card>

        {/* Product List Skeleton */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={(index)} className="overflow-hidden">
              <CardContent className="space-y-4 p-4">
                {/* Product Image */}
                <Skeleton className="h-44 w-full rounded-xl" />

                {/* Product Name */}
                <Skeleton className="h-5 w-3/4" />

                {/* Product Description */}
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />

                {/* Product Price */}
                <Skeleton className="h-6 w-1/3" />

                {/* Product Button */}
                <Skeleton className="h-10 w-full rounded-md" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Loading;
