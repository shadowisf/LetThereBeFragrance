import { X } from "lucide-react";
import ProductCardWishlist from "../cards/ProductCardWishlist";
import { useWishlist } from "@/src/context/WishlistContext";

type SideBarWishlistProps = {
  isWishListOpen: boolean;
  closePanels: () => void;
};

export default function SideBarWishlist({
  isWishListOpen,
  closePanels,
}: SideBarWishlistProps) {
  const { wishlist } = useWishlist();

  return (
    <div
      className={`fixed top-0 bottom-0 right-0 w-full md:w-128 bg-white backdrop-blur-md transform overflow-y-auto ${
        isWishListOpen ? "translate-x-0" : "translate-x-full"
      } transition-transform duration-600 z-100 overflow-hidden`}
    >
      <div className="flex justify-end p-4">
        <button onClick={closePanels} className="text-black">
          <X size={28} />
        </button>
      </div>

      <div className="pb-8 px-6 space-y-8 text-lg">
        <div className="border-b flex justify-between items-center">
          <h1 className="text-3xl">Your Wishlist</h1>
          <h2>{wishlist.length} items</h2>
        </div>

        <div className="space-y-8">
          {wishlist.map((product: any) => (
            <ProductCardWishlist key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
