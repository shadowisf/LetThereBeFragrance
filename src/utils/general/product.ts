"use server";

import { createClient } from "../supabase/server";

export async function readAllFragrances() {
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

export async function readOneFragrance(id: string) {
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

export async function readSuggestedFragrances(id: string) {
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

export async function filterFragrances(column: string, value: string) {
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

export async function sortFragrances(column: string, ascending: boolean) {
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
