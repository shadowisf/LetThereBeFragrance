"use server";

import { createClient } from "../../../utils/supabase/server";

export async function readSingleProduct(id: string) {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(error);
      throw new Error("There was a problem displaying the product.");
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

export async function readSuggestedPerfumes(id: string) {
  try {
    const supabase = await createClient();

    const { data: productData, error: productError } = await supabase
      .from("product")
      .select("concentration, gender")
      .eq("id", id)
      .single();

    if (productError) {
      console.error(productError);
      throw new Error("There was a problem displaying the product.");
    }

    const { concentration, gender } = productData;

    const { data, error } = await supabase
      .from("product")
      .select("*")
      .neq("id", id)
      .or(`concentration.eq.${concentration},gender.eq.${gender}`)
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
    return { error: (error as Error).message };
  }
}

export async function readUserWishList(user: any) {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from("wishlist")
      .select("product_id")
      .eq("user_id", user.id);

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
