import { createClient } from "../../utils/supabase/server";

export async function readAllProducts() {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase.from("product").select("*");

    if (error) {
      console.error(error);
      throw new Error("There was a problem displaying the products.");
    }

    return {
      data,
      error: null,
    };
  } catch (error) {
    console.error(error);
    return { data: null, error: (error as Error).message };
  }
}
