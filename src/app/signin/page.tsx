import Link from "next/link";
import SignInFormClient from "./components/SignInFormClient";

export default function SignInPage() {
  return (
    <main className="py-48 px-6 md:px-16 lg:px-48 space-y-8 min-h-screen grid place-items-center">
      <section className="border p-8 flex flex-col gap-8 max-w-150">
        <h1 className="text-3xl font-bold">Sign In</h1>

        <p className="text-lg">
          Sign in for a Let There Be Fragrance account to easily view and manage
          your past orders anytime, all in one place.
        </p>

        <SignInFormClient />

        <p className="text-sm text-center text-gray-500">
          Don&rsquo;t have an account?{" "}
          <Link href={"/signup"}>
            <u>Sign Up</u>
          </Link>
        </p>
      </section>
    </main>
  );
}
