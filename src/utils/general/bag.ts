"use server";

import { createClient } from "../supabase/server";

export async function readUserBag() {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase.from("bag").select("*");

    if (error) {
      console.error(error);
      throw new Error("There was a problem retrieving your bag.");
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

export async function addToBag(
  user: any,
  product: any,
  quantity: number,
  size: number
) {
  const supabase = await createClient();

  try {
    if (size === 0) {
      console.error("No size is selected.");
      throw new Error("Please select a size.");
    }

    const { error } = await supabase.from("bag").insert({
      user_id: user.id,
      product_id: product.id,
      quantity,
      size,
    });

    if (error) {
      console.error(error);
      throw new Error("There was a problem adding the fragrance to your bag.");
    }

    return {
      data: "Fragrance added to your bag.",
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

export async function removeFromBag(user: any, product: any) {
  const supabase = await createClient();

  try {
    const { error } = await supabase
      .from("bag")
      .delete()
      .eq("user_id", user.id)
      .eq("product_id", product.id);

    if (error) {
      console.error(error);
      throw new Error(
        "There was a problem removing the fragrance from your bag."
      );
    }

    return {
      data: "Fragrance removed from your bag.",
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
