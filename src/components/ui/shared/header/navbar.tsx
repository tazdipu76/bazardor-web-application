import { ShoppingCart } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import type { Category, Item } from "@/types/item.type";
import { Marquee } from "../../marquee";
import { ProfileDropdown } from "./profile-dropdown";

const navItems = async (): Promise<Category[]> => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/bazardor/categories",
  );
  const data = await res.json();
  return Array.isArray(data) ? data : data?.categories || data?.data || [];
};

const loadAllItems = async (): Promise<Item[]> => {
  try {
    const res = await fetch(
      "https://openapi.programming-hero.com/api/bazardor/products",
      {
        next: {
          revalidate: 60 * 5,
        },
      },
    );

    if (!res.ok) {
      throw new Error(`HTTP status: ${res.status}`);
    }

    const items: Item[] = await res.json();
    return items;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
};

const getBanglaDate = () => {
  return new Intl.DateTimeFormat("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
};

const Navbar = async () => {
  const requestHeaders = await headers();
  const [navItemsArray, allItems, session] = await Promise.all([
    navItems(),
    loadAllItems(),
    auth.api.getSession({ headers: requestHeaders }),
  ]);

  const banglaDate = getBanglaDate();
  const marqueeItems = allItems.slice(0, 8);

  const user = session?.user;
  const userName = user?.name || user?.email?.split("@")[0] || "User";
  const userAvatar = user?.image || undefined;

  return (
    <header className="w-full bg-background">
      {/* টপ বার: লোগো + বাংলা তারিখ এবং ডানে Profile Dropdown অথবা Auth Buttons */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#047835] text-white shadow-sm">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight text-foreground sm:text-2xl">
              বাজার দর
            </h1>
            <p className="text-xs text-muted-foreground">{banglaDate}</p>
          </div>
        </Link>

        {user ? (
          <ProfileDropdown name={userName} avatarUrl={userAvatar} />
        ) : (
          <div className="flex items-center gap-6">
            <Link
              href="/login"
              className="text-sm font-medium text-foreground transition-colors hover:text-[#047835]"
            >
              সাইন ইন
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-[#047835] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#03632b]"
            >
              সাইন আপ
            </Link>
          </div>
        )}
      </div>

      {/* ক্যাটাগরি লিস্ট */}
      <nav className="border-t border-border/60 bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-start gap-6 overflow-x-auto px-4 py-3 sm:justify-center sm:gap-8 sm:px-6 lg:px-8">
          {navItemsArray.map((item, index) => {
            const label =
              item.nameBn || item.bn_name || item.name || item.title || "";
            const icon = item.icon || item.image || "";
            const category = item.category || item.id || item._id || index;

            return (
              <Link
                key={String(category)}
                href={`/products/${category}`}
                className="flex shrink-0 items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-[#047835]"
              >
                {icon && <span className="text-base leading-none">{icon}</span>}
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* নিচের মার্কেট প্রাইস স্ক্রলার (children সহ) */}
      {marqueeItems.length > 0 && (
        <Marquee pauseOnHover fadeEdges>
          {marqueeItems.map((item) => (
            <div
              key={item.id}
              className="flex h-12 w-44 shrink-0 items-center justify-center gap-2 border-r border-border/60 px-4 md:w-64"
            >
              <span className="text-base">{item.image}</span>

              <div className="flex min-w-0 items-center gap-2">
                <span className="truncate text-sm font-medium text-foreground">
                  {item.nameBn}
                </span>

                <span className="flex shrink-0 items-center gap-1.5">
                  <span className="text-sm font-bold text-foreground">
                    ৳{item.today}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    /{item.unit}
                  </span>

                  <span
                    className={cn(
                      "text-xs font-medium",
                      item.change.dir === "up"
                        ? "text-destructive"
                        : item.change.dir === "down"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-muted-foreground",
                    )}
                  >
                    {item.change.dir === "up"
                      ? "▲"
                      : item.change.dir === "down"
                        ? "▼"
                        : ""}
                    {Math.abs(item.change.pct)}%
                  </span>
                </span>
              </div>
            </div>
          ))}
        </Marquee>
      )}
    </header>
  );
};

export default Navbar;