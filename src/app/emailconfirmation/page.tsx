import { Suspense } from "react";
import EmailConfirmationClient from "./components/EmailConfirmationClient";

export default function EmailConfirmationPage() {
  return (
    <main className="py-48 px-6 md:px-16 lg:px-48 space-y-8 min-h-screen">
      <Suspense fallback={<p>Loading...</p>}>
        <EmailConfirmationClient />
      </Suspense>
    </main>
  );
}
