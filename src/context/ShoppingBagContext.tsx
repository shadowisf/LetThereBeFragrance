"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { useAuth } from "./AuthContext";
import {
  addToShoppingBag,
  readUserShoppingBag,
  removeFromShoppingBag,
} from "../utils/general/shoppingBag";
import { toast } from "sonner";
import { ShoppingBag, ShoppingBagOrder } from "../types/shoppingBag";
import { Fragrance } from "../types/fragrance";

type ShoppingBagContextType = {
  shoppingBag: ShoppingBag[];
  add: (fragrance: Fragrance, quantity: number, size: number) => Promise<void>;
  remove: (shoppingBag: ShoppingBag, silent?: boolean) => Promise<void>;
};

const ShoppingBagContext = createContext<ShoppingBagContextType>({
  shoppingBag: [],
  add: async () => {},
  remove: async () => {},
});

export function ShoppingBagProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();

  const [shoppingBag, setShoppingBag] = useState<ShoppingBag[]>([]);

  useEffect(() => {
    async function loadBag() {
      if (!session?.user) {
        setShoppingBag([]);
        return;
      }

      const { data, error } = await readUserShoppingBag(session.user);
      if (error) {
        setShoppingBag([]);
        return;
      }

      setShoppingBag(data || []);
    }

    loadBag();
  }, [session?.user]);

  async function add(fragrance: Fragrance, quantity: number, size: number) {
    const { data, error } = await addToShoppingBag(
      session?.user,
      fragrance,
      quantity,
      size
    );
    if (error) {
      toast.error(error);
      return;
    }

    toast.success("Fragrance added to your shopping bag.");
    setShoppingBag((prev) => [...prev, data]);
  }

  async function remove(shoppingBag: ShoppingBag, silent?: boolean) {
    const { error } = await removeFromShoppingBag(shoppingBag);
    if (error) {
      toast.error(error);
      return;
    }

    if (silent) {
      return;
    }

    toast.success("Fragrance removed from your shopping bag.");
    setShoppingBag((prev) => prev.filter((item) => item.id !== shoppingBag.id));
  }

  return (
    <ShoppingBagContext.Provider value={{ shoppingBag, add, remove }}>
      {children}
    </ShoppingBagContext.Provider>
  );
}

export const useShoppingBag = () => useContext(ShoppingBagContext);
