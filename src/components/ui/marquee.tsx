import type React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  fadeEdges?: boolean;
}

export function Marquee({
  children,
  pauseOnHover = true,
  reverse = false,
  fadeEdges = true,
  className,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden border-y border-border bg-background",
        fadeEdges &&
          "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-12 before:bg-[linear-gradient(to_right,var(--color-background),transparent)] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-12 after:bg-[linear-gradient(to_left,var(--color-background),transparent)]",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex w-max shrink-0 animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {/* প্রথম গ্রুপ */}
        <div className="flex shrink-0 items-center">{children}</div>

        {/* ইনফিনিট স্ক্রলিংয়ের জন্য ডুপ্লিকেট গ্রুপ */}
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
