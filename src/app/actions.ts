"use server";

import { createClient } from "../utils/supabase/server";

export async function filterProducts(column: string, value: string) {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq(column, value)
      .limit(4);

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
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}

export async function sortProducts(column: string, ascending: boolean) {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .order(column, { ascending: ascending })
      .limit(4);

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
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}

export async function readSelfSession() {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      console.error(error);
    }

    return { data, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: (error as Error).message };
  }
}

export async function readUserWishList(user: any) {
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

export async function addToWishList(user: any, product: any) {
  const supabase = await createClient();

  try {
    const { error } = await supabase.from("wishlist").insert({
      user_id: user.id,
      product_id: product.id,
    });

    if (error) {
      console.error(error);
      throw new Error(
        "There was a problem adding the product to the wishlist."
      );
    }

    return {
      data: "Fragrance added to wishlist.",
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

export async function removeFromWishList(user: any, product: any) {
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
        "There was a problem removing the product from the wishlist."
      );
    }

    return {
      data: "Fragrance removed from wishlist.",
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
