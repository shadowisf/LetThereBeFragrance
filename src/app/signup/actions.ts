"use server";

import { createClient as createServiceClient } from "@supabase/supabase-js";

export async function createAccount(formData: FormData) {
  const supabase = createServiceClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const firstName = formData.get("firstName")?.toString().trim();
  const lastName = formData.get("lastName")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const country = formData.get("country")?.toString().trim();
  const region = formData.get("region")?.toString().trim();
  const address = formData.get("address")?.toString().trim();

  const { data, error: authError } = await supabase.auth.admin.createUser({
    email: email,
    password: password,
    user_metadata: {
      display_name: `${firstName} ${lastName}`,
    },
    phone: phone,
  });

  const { error: addressError } = await supabase.from("Address").insert({
    id: data.user?.id,
    country: country,
    region: region,
    address: address,
  });

  if (authError || addressError) {
    throw new Error(authError?.message || addressError?.message);
  }
}
