import FilledButton from "../../components/ui/FilledButton";
import SignInForm from "./components/SignInFormClient";

export default function Signin() {
  /* const handlePasswordReset = async () => {
    setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Password reset email sent. Please check your inbox.");
      setShowForgotForm(false);
    }
  }; */

  return (
    <main className="py-48 px-6 md:px-16 lg:px-48 space-y-8 min-h-screen flex gap-8 ">
      <section className="border p-8 flex flex-col gap-4">
        <h1 className="text-3xl">Greetings New Customer!</h1>

        <p className="text-lg">
          Create an account now and stay updated with the latest Let There Be
          Fragrance releases—be the first to experience what’s next!
        </p>

        <FilledButton size="lg" href="/signup">
          Create Your Account
        </FilledButton>
      </section>

      <section>
        <div className="border p-8 flex flex-col gap-4">
          <h1 className="text-3xl">Already have an account?</h1>

          <p className="text-lg">
            Sign in for a Let There Be Fragrance account to easily view and
            manage your past orders anytime, all in one place.
          </p>

          <SignInForm />

          <button type="button" className="text-lg text-right underline">
            Forgot Password?
          </button>

          {/* {showForgotForm && (
            <div className="p-4 rounded mt-4 space-y-4 border">
              <p className="text-sm">
                Enter your email to receive a password reset link:
              </p>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border-b py-2"
              />
              <FilledButton size="md" type="button">
                Send Reset Link
              </FilledButton>
            </div>
          )}

          {message && (
            <div className="text-sm mt-4 text-center bg-yellow-100 text-yellow-800 p-2 rounded">
              {message}
            </div>
          )} */}
        </div>
      </section>
    </main>
  );
}
