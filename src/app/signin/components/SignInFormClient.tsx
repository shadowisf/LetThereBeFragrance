"use client";

import FilledButton from "@/src/components/ui/FilledButton";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ErrorMessage from "@/src/components/layout/ErrorMessage";
import { signIn } from "@/src/utils/general/authClient";

export default function SignInFormClient() {
  const router = useRouter();

  const [error, setError] = useState("");

  async function handleSignIn(formData: FormData) {
    const { data, error } = await signIn(formData);

    if (data) {
      router.push("/");
    } else if (error) {
      setError(error);
    }
  }

  return (
    <form action={handleSignIn} className="flex flex-col gap-8">
      <input
        type="email"
        name="email"
        className="border-b w-full py-2 focus:outline-none focus:ring-0"
        placeholder="E-mail"
        required
        autoComplete="email"
      />
      <input
        type="password"
        name="password"
        className="border-b w-full py-2 focus:outline-none focus:ring-0"
        placeholder="Password"
        required
        autoComplete="current-password"
      />

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <FilledButton size="lg" type="submit">
        Sign In
      </FilledButton>
    </form>
  );
}
