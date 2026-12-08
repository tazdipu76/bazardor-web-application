"use client";

import { ChevronDown, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "@/lib/actions/auth-actions";

interface ProfileDropdownProps {
  name?: string;
  avatarUrl?: string;
  onLogout?: () => void;
}

export function ProfileDropdown({
  name = "User",
  avatarUrl,
  onLogout,
}: ProfileDropdownProps) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleLogout = async () => {
    if (onLogout) {
      onLogout();
      return;
    }

    setIsSigningOut(true);

    try {
      await signOut();
      toast.success("সফলভাবে লগ আউট হয়েছে।");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Failed to sign out:", error);
      toast.error("লগ আউট করা যায়নি।");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span className="flex items-center gap-2.5">
          <Avatar className="h-9 w-9 border border-border">
            <AvatarImage
              src={avatarUrl}
              alt={name}
              referrerPolicy="no-referrer"
            />
            <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-foreground">{name}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem className="cursor-pointer">
          <Link href="/profile" className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span>প্রোফাইল</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="cursor-pointer"
          disabled={isSigningOut}
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 text-destructive" />
          <span className="text-destructive">
            {isSigningOut ? "লগ আউট হচ্ছে..." : "লগআউট"}
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}