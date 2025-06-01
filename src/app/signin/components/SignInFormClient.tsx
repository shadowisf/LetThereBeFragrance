"use client";

import FilledButton from "@/src/components/ui/FilledButton";
import { SignIn } from "../actions";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ErrorMessage from "@/src/components/layout/ErrorMessage";
import Link from "next/link";

export default function SignInForm() {
  const router = useRouter();

  const [error, setError] = useState("");

  async function handleSignIn(formData: FormData) {
    const { data, error } = await SignIn(formData);

    if (data?.session) {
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
      />
      <input
        type="password"
        name="password"
        className="border-b w-full py-2 focus:outline-none focus:ring-0"
        placeholder="Password"
        required
      />

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <FilledButton size="lg" type="submit">
        Sign In
      </FilledButton>
    </form>
  );
}
