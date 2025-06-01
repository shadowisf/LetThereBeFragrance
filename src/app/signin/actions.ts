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
      console.error(error.message);
      throw new Error("Invalid email or password.");
    }

    /* if (!data.user?.email_confirmed_at) {
      console.error("Email not verified.");
      throw new Error("Please verify your email before signing in.");
    } */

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
    await supabase.auth.signOut();
    return { data: null, error: null };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}
