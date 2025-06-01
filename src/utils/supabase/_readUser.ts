"use server";

import { createClient } from "./server";

export async function readUser() {
  const supabase = await createClient();
  const { data: user } = await supabase.auth.getUser();

  return user;
}
