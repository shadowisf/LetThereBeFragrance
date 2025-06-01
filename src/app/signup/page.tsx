import Link from "next/link";
import SignUpForm from "./components/SignUpFormClient";

export default function SignUp() {
  return (
    <main className="py-48 px-6 md:px-16 lg:px-48 space-y-8 min-h-screen flex justify-center">
      <div className="w-full max-w-2xl border p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-semibold">Create Account</h1>
        <p className="text-gray-600">
          Join Let There Be Fragrance and never miss an update!
        </p>

        <SignUpForm />

        <p className="text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link href="/signin" className="underline text-black">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
