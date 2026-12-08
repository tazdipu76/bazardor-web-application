
import { Card, CardContent } from "@/components/ui/card";

const Loading = () => {
  return (
    <main className="min-h-screen bg-[#f3f5f1] p-4 font-sans text-foreground sm:p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-6 animate-pulse">
        {/* Category Header Skeleton */}
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-muted p-2">
              <div className="h-10 w-10 rounded-full bg-gray-200" />
            </div>

            <div className="flex flex-col gap-2">
              <div className="h-7 w-40 rounded-md bg-gray-200" />
              <div className="h-4 w-56 rounded-md bg-gray-200" />
            </div>
          </CardContent>
        </Card>

        {/* Product List Skeleton */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={(index)} className="overflow-hidden">
              <CardContent className="space-y-4 p-4">
                {/* Product Image */}
                <div className="h-44 w-full rounded-xl bg-gray-200" />

                {/* Product Name */}
                <div className="h-5 w-3/4 rounded-md bg-gray-200" />

                {/* Product Description */}
                <div className="h-4 w-full rounded-md bg-gray-200" />

                {/* Price */}
                <div className="h-6 w-1/3 rounded-md bg-gray-200" />

                {/* Button */}
                <div className="h-10 w-full rounded-md bg-gray-200" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Loading;
