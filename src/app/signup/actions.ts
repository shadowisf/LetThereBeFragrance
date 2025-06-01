"use server";

import { createClient as createServiceClient } from "@supabase/supabase-js";

export async function SignUp(formData: FormData) {
  const supabase = createServiceClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  try {
    const firstName = formData.get("firstName")?.toString().trim();
    const lastName = formData.get("lastName")?.toString().trim();
    const display_name = `${firstName} ${lastName}`;
    const email = formData.get("email")?.toString().trim();
    const password = formData.get("password")?.toString();
    const phone = formData.get("phone")?.toString().trim();
    const country = formData.get("country")?.toString().trim();
    const region = formData.get("region")?.toString().trim();
    const address = formData.get("address")?.toString().trim();
    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !phone ||
      !country ||
      !region ||
      !address
    ) {
      console.error("Missing required fields.");
      throw new Error("Missing required fields.");
    }

    const { data, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        display_name,
      },
      phone,
      /* email_confirm: true, */
    });
    if (authError) {
      console.error(authError.message);
      throw new Error("There was an error creating your account.");
    }

    const { error: addressError } = await supabase.from("address").insert({
      id: data.user.id,
      country,
      region,
      address,
    });
    if (addressError) {
      await supabase.auth.admin.deleteUser(data.user.id);
      console.error(addressError.message);
      throw new Error("There was an error creating your account.");
    }

    return {
      data: "Account created successfully.",
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}
