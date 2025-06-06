"use server";

import { ShoppingBag } from "@/src/app/types/shoppingBag";
import { createClient } from "../supabase/server";
import { User } from "@supabase/supabase-js";
import { Fragrance } from "@/src/app/types/fragrance";

export async function readUserShoppingBag(user: User | undefined) {
  const supabase = await createClient();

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
  user: User | undefined,
  product: Fragrance,
  quantity: number,
  size: number
) {
  const supabase = await createClient();

  try {
    if (!user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to add fragrances to your shopping bag.");
    }

    if (size === 0) {
      console.error("No size is selected.");
      throw new Error("Please select a size.");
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

  try {
    if (!bag) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to remove fragrances from your bag.");
    }

    const { error } = await supabase.from("bag").delete().eq("id", bag.id);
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
