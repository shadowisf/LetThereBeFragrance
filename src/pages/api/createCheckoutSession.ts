import { OrderCheckout } from "@/src/types/order";
import { createClient } from "@supabase/supabase-js";
import { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-05-28.basil",
  typescript: true,
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    try {
      const { items } = req.body as { items?: OrderCheckout[] };

      if (
        !Array.isArray(items) ||
        items.length === 0 ||
        !items.every(
          (item) =>
            ["string", "number"].includes(typeof item?.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity >= 1
        )
      ) {
        res.status(400).json({ error: "Invalid shopping bag." });
        return;
      }

      // Names, images and prices come from the database, never from the
      // browser, so nobody can check out at a price they made up.
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const ids = [...new Set(items.map((item) => String(item.id)))];
      const { data: products, error: productError } = await supabase
        .from("product")
        .select("id, name, price, image")
        .in("id", ids);
      if (productError || !products || products.length !== ids.length) {
        res.status(400).json({ error: "Some fragrances could not be found." });
        return;
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: items.map((item) => {
          const product = products.find(
            (p) => String(p.id) === String(item.id)
          )!;
          return {
            price_data: {
              currency: "aed",
              product_data: {
                name: product.name,
                images: product.image ? [product.image] : [],
              },
              unit_amount: Math.round(product.price * 100),
            },
            quantity: item.quantity,
          };
        }),
        success_url: `${req.headers.origin}/orderconfirmation`,
        cancel_url: `${req.headers.origin}/`,
      });

      res.status(200).json({ url: session.url });
    } catch (err) {
      const msg = (err as Error).message;
      res.status(500).json({ error: msg });
    }
  } else {
    res.setHeader("Allow", "POST");
    res.status(405).end("Method Not Allowed");
  }
}
