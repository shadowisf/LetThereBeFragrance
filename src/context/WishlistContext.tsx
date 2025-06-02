"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { addToWishList, removeFromWishList } from "../utils/general/wishlist";

interface WishlistContextType {
  wishlist: number[];
  add: (id: number) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  add: async () => {},
  remove: async () => {},
});

export default function WishlistProvider({
  children,
  initialWishlist,
}: {
  children: ReactNode;
  initialWishlist: any[]; // array of product objects
}) {
  const { session } = useAuth();

  const [wishlist, setWishlist] = useState<any[]>(initialWishlist || []);

  async function add(product: any) {
    if (!session?.user) return;

    const { error } = await addToWishList(session.user, product);
    if (error) {
      console.error(error);
      return;
    }

    setWishlist((prev) => {
      const alreadyExists = prev.some((item) => item.id === product.id);
      if (alreadyExists) return prev;
      return [...prev, product];
    });
  }

  async function remove(product: any) {
    if (!session?.user) return;

    const { error } = await removeFromWishList(session.user, product);
    if (error) {
      console.error(error);
      return;
    }

    setWishlist((prev) => prev.filter((item) => item.id !== product.id));
  }

  return (
    <WishlistContext.Provider value={{ wishlist, add, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
