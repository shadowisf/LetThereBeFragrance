"use server";

import { createClient } from "../supabase/server";

// The signed-in user always comes from the session cookie on the server,
// never from the browser, so nobody can act as someone else.
export async function readUserOrders() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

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

// The order is built from the user's bag as stored in the database, priced
// with the product prices in the database, so the browser can't change what
// is ordered or what it costs.
export async function createOrder() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  try {
    if (!user) {
      console.error("User is not logged in.");
      throw new Error("Please sign in to create an order.");
    }

    const { data: shoppingBag, error: bagError } = await supabase
      .from("bag")
      .select(`*, product:product_id(*)`)
      .eq("user_id", user.id);
    if (bagError) {
      console.error(bagError.message);
      throw new Error("There was a problem creating your order.");
    }
    if (!shoppingBag || !shoppingBag.length) {
      throw new Error("Your shopping bag is empty.");
    }

    let totalPrice = 0;

    shoppingBag.forEach((item) => {
      totalPrice += item.product.price * item.quantity;
    });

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
