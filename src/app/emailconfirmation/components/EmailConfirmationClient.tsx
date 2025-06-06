"use client";

import { redirect, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorMessage from "@/src/components/layout/ErrorMessage";

export default function EmailConfirmationClient() {
  const searchParams = useSearchParams();
  const errorDescription = searchParams?.get("error_description");

  const [error, setError] = useState("");

  useEffect(() => {
    if (errorDescription) {
      setError(errorDescription);
    } else {
      const timeout = setTimeout(() => {
        redirect("/");
      }, 2000);

      return () => clearTimeout(timeout);
    }
  }, [errorDescription]);

  return (
    <>
      <div className="flex items-center gap-4">
        <h1 className="font-bold text-3xl text-center">
          {error ? "Error" : "Email Confirmation"}
        </h1>
        <div className="flex-grow border-t border-black" />
      </div>

      {error ? (
        <ErrorMessage>{error}</ErrorMessage>
      ) : (
        <>
          <p>Your email has been confirmed.</p>
          <p>Redirecting you shortly...</p>
        </>
      )}
    </>
  );
}
