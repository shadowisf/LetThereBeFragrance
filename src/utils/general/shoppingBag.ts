"use server";

import { ShoppingBag } from "@/src/types/shoppingBag";
import { createClient } from "../supabase/server";
import { Fragrance } from "@/src/types/fragrance";

// The signed-in user always comes from the session cookie on the server,
// never from the browser, so nobody can act as someone else.
export async function readUserShoppingBag() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  try {
    if (!user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to view your shopping bag.");
    }

    const { data, error } = await supabase
      .from("bag")
      .select(`*, product:product_id(*)`)
      .eq("user_id", user.id);
    if (error) {
      console.error(error.message);
      throw new Error("There was a problem retrieving your bag.");
    }

    console.log(`User ${user.id} bag loaded.`);
    return {
      data,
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

export async function addToShoppingBag(
  product: Fragrance,
  quantity: number,
  size: number
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  try {
    if (!user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to add fragrances to your shopping bag.");
    }

    if (size === 0) {
      console.error("No size is selected.");
      throw new Error("Please select a size.");
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      console.error("Invalid quantity.");
      throw new Error("Please choose a valid quantity.");
    }

    const { data, error } = await supabase
      .from("bag")
      .insert({
        user_id: user.id,
        product_id: product.id,
        quantity,
        size,
      })
      .select(`*, product:product_id(*)`)
      .single();
    if (error) {
      console.error(error.message);
      throw new Error("There was a problem adding the fragrance to your bag.");
    }

    console.log(`${data.product_id} added to bag of ${data.user_id}.`);
    return {
      data,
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

export async function removeFromShoppingBag(bag: ShoppingBag) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  try {
    if (!bag || !user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to remove fragrances from your bag.");
    }

    const { error } = await supabase
      .from("bag")
      .delete()
      .eq("id", bag.id)
      .eq("user_id", user.id);
    if (error) {
      console.error(error.message);
      throw new Error(
        "There was a problem removing the fragrance from your bag."
      );
    }

    console.log(`${bag.product_id} removed from bag of ${bag.user_id}.`);
    return {
      error: null,
    };
  } catch (error) {
    console.error(error);
    return {
      error: (error as Error).message,
    };
  }
}
