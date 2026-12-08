
const Loading = () => {
  return (
    <main className="min-h-screen bg-[#f3f6f3] px-4 py-12 sm:px-6 lg:px-8 animate-pulse">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        {/* Header Skeleton */}
        <header>
          <div className="h-8 w-40 rounded-md bg-gray-200" />
          <div className="mt-3 h-4 w-64 rounded-md bg-gray-200" />
        </header>

        {/* Profile Card Skeleton */}
        <section className="flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex min-w-0 items-center gap-4">
            <div className="h-14 w-14 shrink-0 rounded-full bg-gray-200" />

            <div className="flex flex-col gap-2">
              <div className="h-5 w-32 rounded-md bg-gray-200" />
              <div className="h-4 w-44 rounded-md bg-gray-200" />
            </div>
          </div>

          <div className="h-9 w-24 shrink-0 rounded-md bg-gray-200" />
        </section>

        {/* Settings Form Skeleton */}
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 h-5 w-16 rounded-md bg-gray-200" />

          <div className="flex flex-col gap-4">
            <div className="flex w-full flex-col gap-2">
              <div className="h-4 w-12 rounded-md bg-gray-200" />
              <div className="h-10 w-full rounded-md bg-gray-200" />
            </div>

            <div className="mt-2 h-10 w-full rounded-md bg-gray-200" />
          </div>
        </section>
      </div>
    </main>
  );
};

export default Loading;
