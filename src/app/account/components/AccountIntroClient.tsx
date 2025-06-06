"use client";

import FilledButton from "@/src/components/ui/FilledButton";
import Spinner from "@/src/components/ui/Spinner";
import { useAuth } from "@/src/context/AuthContext";
import { readUserOrders } from "@/src/utils/general/order";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { Order } from "../../../types/order";

export default function AccountIntroClient() {
  const { session, signOut } = useAuth();

  const [isPending, startTrasition] = useTransition();
  const [orderData, setOrderData] = useState<Order[] | null>([]);

  useEffect(() => {
    async function loadOrders() {
      if (!session?.user) return;

      const { data, error } = await readUserOrders(session.user);
      if (error) {
        return;
      }

      setOrderData(data);
    }

    loadOrders();
  }, [session?.user]);

  return (
    <>
      {isPending && <Spinner />}

      <div className="flex items-center gap-4">
        <div className="flex-grow border-t border-black" />
        <h1 className="font-bold text-3xl text-center">
          Hello, {session?.user.user_metadata.display_name}
        </h1>
        <div className="flex-grow border-t border-black" />
      </div>

      <div className="px-6 md:px-16 lg:px-48 space-y-8">
        <p>Welcome back to your account dashboard.</p>
      </div>

      <div className="px-6 md:px-16 lg:px-48 space-y-8">
        <table className="w-full border text-left">
          <thead>
            <tr>
              <th className="px-4 py-2 border">Order ID</th>
              <th className="px-4 py-2 border">Fragrances</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Total</th>
              <th className="px-4 py-2 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {orderData && orderData.length > 0 ? (
              orderData?.map((order) => (
                <tr key={order.id}>
                  <td className="px-4 py-2 border">{order.id}</td>
                  <td className="px-4 py-2 border">
                    <div>
                      {order.order_item.map((item, index: number) => (
                        <div key={index}>
                          {item.quantity}x {item.size}ml{" "}
                          <Link href={`/product/${item.product.id}`}>
                            <u>{item.product.name}</u>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-2 border capitalize">
                    {order.status}
                  </td>
                  <td className="px-4 py-2 border">AED {order.total_price}</td>
                  <td className="px-4 py-2 border-b">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-2 border-b">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 md:px-16 lg:px-48 space-y-8 flex justify-end">
        <FilledButton
          size="lg"
          onClick={() =>
            startTrasition(async () => {
              signOut();
            })
          }
        >
          Sign Out
        </FilledButton>
      </div>
    </>
  );
}
