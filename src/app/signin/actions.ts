"use server";

import { createClient } from "../../utils/supabase/server";

export async function SignIn(formData: FormData) {
  const supabase = await createClient();

  try {
    const email = formData.get("email")?.toString().trim();
    const password = formData.get("password")?.toString().trim();

    if (!email || !password) {
      console.error("Missing required fields.");
      throw new Error("Missing required fields.");
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      if (error.message.toLowerCase().includes("email not confirmed")) {
        console.error("User email is not verified.");
        throw new Error("Please verify your email before signing in.");
      }

      console.error(error.message);
      throw new Error("Invalid email or password.");
    }

    return { data, error: null };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}

export async function SignOut() {
  const supabase = await createClient();

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error.message);
      throw new Error("There was a problem signing out.");
    }

    return { data: true, error: null };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}
