"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { addToBag, removeFromBag } from "../utils/general/bag";

interface BagContextType {
  bag: any[];
  add: (product: any, quantity: number, size: number) => Promise<void>;
  remove: (bag: any) => Promise<void>;
}

const BagContext = createContext<BagContextType>({
  bag: [],
  add: async () => {},
  remove: async () => {},
});

export function BagProvider({
  children,
  initialBag = [],
}: {
  children: ReactNode;
  initialBag: any[];
}) {
  const { session } = useAuth();
  const [bag, setBag] = useState<any[]>(initialBag);
  const [notification, setNotification] = useState<string | null>(null);
  const [notificationType, setNotificationType] = useState<
    "success" | "error" | "info"
  >("info");

  const showNotification = (message: string, type: "success" | "error" | "info" = "info") => {
    setNotification(message);
    setNotificationType(type);
    setTimeout(() => setNotification(null), 3000);
  };

  async function add(product: any, quantity: number, size: number) {
    if (!session?.user) {
      showNotification("Please sign in to add fragrances to your bag.", "error");
      return;
    }

    if (!size) {
      showNotification("Please select a size.", "info");
      return;
    }

    const { data, error } = await addToBag(session.user, product, quantity, size);
    if (error) {
      console.error(error);
      showNotification("There was a problem adding the fragrance to your bag.", "error");
      return;
    }

    setBag((prev) => [...prev, data]);
    showNotification(`${product.name} added to your bag!`, "success");
  }

  async function remove(bag: any) {
    if (!session?.user) {
      showNotification("Please sign in to remove items from your bag.", "error");
      return;
    }

    const { error } = await removeFromBag(bag);
    if (error) {
      console.error(error);
      showNotification("There was a problem removing the item.", "error");
      return;
    }

    setBag((prev) => prev.filter((item) => item.id !== bag.id));
    showNotification("Item removed from your bag.", "success");
  }

  return (
    <BagContext.Provider value={{ bag, add, remove }}>
      {children}
      {notification && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-md text-white transition-all opacity-100
            ${notificationType === "success" ? "bg-green-600" : ""}
            ${notificationType === "error" ? "bg-red-600" : ""}
            ${notificationType === "info" ? "bg-yellow-500 text-black" : ""}
          `}
        >
          {notification}
        </div>
      )}
    </BagContext.Provider>
  );
}

export const useBag = () => useContext(BagContext);
