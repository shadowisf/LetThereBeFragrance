"use server";

import { User } from "@supabase/supabase-js";
import { createClient } from "../supabase/server";
import { ShoppingBag, ShoppingBagOrder } from "@/src/types/shoppingBag";

export async function readUserOrders(user: User | undefined) {
  const supabase = await createClient();

  try {
    if (!user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to view your orders.");
    }

    const { data, error } = await supabase
      .from("order")
      .select(
        `
    *,
    order_item (
      *,
      product (
        *
      )
    )
  `
      )
      .eq("user_id", user.id);
    if (error) {
      console.error(error.message);
      throw new Error("There was a problem retrieving your orders.");
    }

    console.log(`User ${user.id} orders loaded.`);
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

export async function createOrder(
  user: User | undefined,
  shoppingBag: ShoppingBag[]
) {
  const supabase = await createClient();

  let totalPrice = 0;

  shoppingBag.forEach((item) => {
    item.total_price = item.product.price * item.quantity;
    totalPrice += item.total_price;
  });

  try {
    if (!user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to create an order.");
    }

    const { data: orderData, error: orderError } = await supabase
      .from("order")
      .insert({
        user_id: user.id,
        total_price: totalPrice,
        status: "pending",
      })
      .select()
      .single();
    if (orderError) {
      console.error(orderError.message);
      throw new Error("There was a problem creating your order.");
    }

    const orderItems = shoppingBag.map((item) => ({
      order_id: orderData.id,
      product_id: item.product.id,
      quantity: item.quantity,
      size: item.size,
    }));

    const { data, error: orderItemError } = await supabase
      .from("order_item")
      .insert(orderItems);
    if (orderItemError) {
      console.error(orderItemError.message);
      throw new Error("There was a problem creating your order.");
    }

    console.log(`Order ${orderData.id} created.`);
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
