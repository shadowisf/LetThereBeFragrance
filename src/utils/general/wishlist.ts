"use server";

import { createClient } from "../supabase/server";

export async function readUserWishlist(user: any) {
  const supabase = await createClient();

  try {
    const { data: wishlistData, error: wishlistError } = await supabase
      .from("wishlist")
      .select("product_id")
      .eq("user_id", user.id);

    if (wishlistError) {
      console.error(wishlistError);
      throw new Error("There was a problem retrieving your wishlist.");
    }

    const { data, error } = await supabase
      .from("product")
      .select("*")
      .in(
        "id",
        wishlistData.map((item: any) => item.product_id)
      );

    if (error) {
      console.error(error);
      throw new Error("There was a problem retrieving your wishlist.");
    }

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

export async function addToWishlist(user: any, product: any) {
  const supabase = await createClient();

  try {
    const { error } = await supabase.from("wishlist").insert({
      user_id: user.id,
      product_id: product.id,
    });

    if (error) {
      console.error(error);
      throw new Error(
        "There was a problem adding the fragrance to your wishlist."
      );
    }

    return {
      data: "Fragrance added to your wishlist.",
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

export async function removeFromWishlist(user: any, product: any) {
  const supabase = await createClient();

  try {
    const { error } = await supabase
      .from("wishlist")
      .delete()
      .eq("user_id", user.id)
      .eq("product_id", product.id);

    if (error) {
      console.error(error);
      throw new Error(
        "There was a problem removing the fragrance from your wishlist."
      );
    }

    return {
      data: "Fragrance removed from your wishlist.",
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
