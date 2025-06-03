"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { useAuth } from "./AuthContext";
import { addToBag, readUserBag, removeFromBag } from "../utils/general/bag";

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

export function BagProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();

  const [bag, setBag] = useState<any[]>([]);

  useEffect(() => {
    async function loadWishlist() {
      if (session?.user) {
        const { data, error } = await readUserBag(session.user);
        if (!error) {
          setBag(data || []);
        }
      } else {
        setBag([]);
      }
    }

    loadWishlist();
  }, [session?.user]);

  async function add(product: any, quantity: number, size: number) {
    if (!session?.user) {
      alert("Please sign in to add fragrances to your bag.");
      return;
    }

    const { data, error } = await addToBag(
      session.user,
      product,
      quantity,
      size
    );
    if (error) {
      console.error(error);
      return;
    }

    setBag((prev) => [...prev, data]);
  }

  async function remove(bag: any) {
    if (!session?.user) {
      alert("Please sign in to remove items from your bag.");
      return;
    }

    const { error } = await removeFromBag(bag);
    if (error) {
      console.error(error);
      return;
    }

    setBag((prev) => prev.filter((item) => item.id !== bag.id));
  }

  return (
    <BagContext.Provider value={{ bag, add, remove }}>
      {children}
    </BagContext.Provider>
  );
}

export const useBag = () => useContext(BagContext);
