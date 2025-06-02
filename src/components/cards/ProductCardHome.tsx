"use client";

import { useAuth } from "@/src/context/AuthContext";
import { useWishlist } from "@/src/context/WishlistContext";
import { Heart } from "lucide-react";
import Link from "next/link";

type ProductCardHomeProps = {
  product: any;
};

export default function ProductCardHome({ product }: ProductCardHomeProps) {
  const { session } = useAuth();
  const { wishlist, add, remove } = useWishlist();

  const isInWishlist = wishlist.some((item: any) => item.id === product.id);

  return (
    <Link
      className="flex flex-col gap-4 justify-center items-center w-full hover:scale-105 transition-hover duration-300"
      href={`/product/${product.id}`}
    >
      <div
        className="w-full aspect-square bg-cover bg-center border p-4 flex justify-end items-start"
        style={{
          backgroundImage: `url(${
            product.image ? product.image : "/perfume_default.png"
          })`,
        }}
      >
        {session && (
          <Heart
            size={24}
            className="cursor-pointer"
            fill={isInWishlist ? "black" : "none"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              isInWishlist ? remove(product) : add(product);
            }}
          />
        )}
      </div>
      <div className="text-center">
        <p className="text-xl font-semibold">{product.name}</p>
        <p className="text-gray-700 text-md">AED {product.price}.00</p>
      </div>
    </Link>
  );
}
