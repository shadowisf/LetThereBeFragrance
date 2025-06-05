"use client";

import FilledButton from "@/src/components/ui/FilledButton";
import { useAuth } from "@/src/context/AuthContext";

export default function HelloUser() {
  const { session, signOut } = useAuth();

  return (
    <>
      <div className="flex items-center gap-4">
        <div className="flex-grow border-t border-black" />
        <h1 className="font-bold text-3xl text-center">
          Hello, {session?.user.user_metadata.display_name}
        </h1>
        <div className="flex-grow border-t border-black" />
      </div>

      <div className="px-6 md:px-16 lg:px-48 space-y-8 max-w-4xl mx-auto">
        <p>Welcome back to your account dashboard.</p>

        <FilledButton size="lg" onClick={signOut}>
          Sign Out
        </FilledButton>
      </div>
    </>
  );
}
