"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signOut, updateUser } from "@/lib/actions/auth-actions";

interface ProfileFormProps {
  name: string;
}

export default function ProfileForm({ name }: ProfileFormProps) {
  const router = useRouter();
  const [currentName, setCurrentName] = useState(name);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);

    try {
      const result = await updateUser({ name: currentName });

      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast.error("প্রোফাইল আপডেট করা যায়নি।");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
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
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-medium">
            নাম
          </Label>

          <Input
            id="name"
            value={currentName}
            onChange={(event) => setCurrentName(event.target.value)}
            placeholder="আপনার নাম"
            required
            maxLength={100}
          />
        </div>

        <Button type="submit" disabled={isSaving}>
          {isSaving ? "সংরক্ষণ হচ্ছে..." : "নাম সংরক্ষণ করুন"}
        </Button>
      </form>

      <div className="border-t pt-4">
        <p className="mb-3 text-xs text-muted-foreground">
          এই ডিভাইস থেকে আপনার অ্যাকাউন্ট লগ আউট করুন।
        </p>

        <Button
          type="button"
          variant="destructive"
          disabled={isSigningOut}
          onClick={handleSignOut}
        >
          {isSigningOut ? "লগ আউট হচ্ছে..." : "লগ আউট"}
        </Button>
      </div>
    </div>
  );
}
