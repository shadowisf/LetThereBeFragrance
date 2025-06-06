"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useTransition,
} from "react";
import { useAuth } from "./AuthContext";
import {
  addToWishlist,
  readUserWishlist,
  removeFromWishlist,
} from "../utils/general/wishlist";
import { toast } from "sonner";
import { Fragrance } from "../app/types/fragrance";
import { Wishlist } from "../app/types/wishlist";

type WishlistContextType = {
  wishlist: Wishlist[];
  add: (fragrance: Fragrance) => Promise<void>;
  remove: (fragrance: Fragrance) => Promise<void>;
};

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

  const [wishlist, setWishlist] = useState<Wishlist[]>([]);

  useEffect(() => {
    async function loadWishlist() {
      if (!session?.user) {
        setWishlist([]);
        return;
      }

      const { data, error } = await readUserWishlist(session.user);
      if (error) {
        setWishlist([]);
        return;
      }

      setWishlist(data || []);
    }

    loadWishlist();
  }, [session?.user]);

  async function add(fragrance: Fragrance) {
    const { data, error } = await addToWishlist(session?.user, fragrance);
    if (error) {
      toast.error(error);
      return;
    }

    toast.success("Fragrance added to your wishlist.");
    setWishlist((prev) => {
      const alreadyExists = prev.some(
        (item) => item.product.id === fragrance.id
      );
      if (alreadyExists) return prev;
      return [...prev, data];
    });
  }

  async function remove(fragrance: Fragrance) {
    const { error } = await removeFromWishlist(session?.user, fragrance);
    if (error) {
      toast.error(error);
      return;
    }

    toast.success("Fragrance removed from your wishlist.");

    setWishlist((prev) =>
      prev.filter((item) => item.product.id !== fragrance.id)
    );
  }

  return (
    <WishlistContext.Provider value={{ wishlist, add, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
