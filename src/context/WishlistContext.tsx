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
  addToWishlist,
  readUserWishlist,
  removeFromWishlist,
} from "../utils/general/wishlist";

interface WishlistContextType {
  wishlist: any[];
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
}: {
  children: ReactNode;
}) {
  const { session } = useAuth();

  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    async function loadWishlist() {
      if (session?.user) {
        const { data, error } = await readUserWishlist(session.user);
        if (!error) {
          setWishlist(data || []);
        }
      } else {
        setWishlist([]);
      }
    }

    loadWishlist();
  }, [session?.user]);

  async function add(product: any) {
    if (!session?.user) {
      alert("Please sign in to add fragrances to your wishlist.");
      return;
    }

    const { data, error } = await addToWishlist(session.user, product);
    if (error) {
      console.error(error);
      return;
    }

    setWishlist((prev) => {
      const alreadyExists = prev.some((item) => item.product.id === product.id);
      if (alreadyExists) return prev;
      return [...prev, data];
    });
  }

  async function remove(product: any) {
    if (!session?.user) {
      alert("Please sign in to remove fragrances from your wishlist.");
      return;
    }

    const { error } = await removeFromWishlist(session.user, product);
    if (error) {
      console.error(error);
      return;
    }

    setWishlist((prev) =>
      prev.filter((item) => item.product.id !== product.id)
    );
  }

  return (
    <WishlistContext.Provider value={{ wishlist, add, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
