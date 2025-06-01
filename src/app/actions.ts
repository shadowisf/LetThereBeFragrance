"use server";

import { createClient } from "../utils/supabase/server";

type filterProductsProps = {
  column: string;
  value: string;
};

export async function filterProducts({ column, value }: filterProductsProps) {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .eq(column, value)
      .limit(4);

    if (error) {
      console.error(error.message);
      throw new Error("There was a problem displaying the products.");
    }

    return {
      data,
      error: null,
    };
  } catch (error) {
    console.error(error as Error);
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}

type sortProductsProps = {
  column: string;
  ascending: boolean;
};

export async function sortProducts({ column, ascending }: sortProductsProps) {
  const supabase = await createClient();

  try {
    const { data, error } = await supabase
      .from("product")
      .select("*")
      .order(column, { ascending: ascending })
      .limit(4);

    if (error) {
      console.error(error.message);
      throw new Error("There was a problem displaying the products.");
    }

    return {
      data,
      error: null,
    };
  } catch (error) {
    console.error(error as Error);
    return {
      data: null,
      error: (error as Error).message,
    };
  }
}
