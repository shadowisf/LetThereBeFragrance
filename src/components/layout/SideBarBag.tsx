import { X } from "lucide-react";
import FilledButton from "../ui/FilledButton";
import FragranceCardBag from "../cards/FragranceCardBag";
import { useBag } from "@/src/context/BagContext";

type SideBarBagProps = {
  isCartOpen: boolean;
  closePanels: () => void;
};

export default function SideBarBag({
  isCartOpen,
  closePanels,
}: SideBarBagProps) {
  const { bag } = useBag();

  const subtotal = bag.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div
      className={`fixed top-0 bottom-0 right-0 w-full lg:w-224 bg-white backdrop-blur-md transform overflow-y-auto ${
        isCartOpen ? "translate-x-0" : "translate-x-full"
      } transition-transform duration-600 z-100 overflow-hidden`}
    >
      <div className="flex justify-end p-4">
        <button onClick={closePanels} className="text-black">
          <X size={28} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 px-6 text-lg pb-8">
        <div className="order-2 lg: order-1  space-y-8">
          <div className="border-b flex justify-between items-center">
            <h1 className="text-3xl">Shopping Bag</h1>
            <h2>{bag.length} items</h2>
          </div>

          <div className="space-y-8">
            {bag.map((item, index) => (
              <FragranceCardBag key={index} bag={item} />
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <div className="border-b">
            <h1 className="text-3xl">Order Summary</h1>
          </div>

          <div>
            <div className="flex justify-between">
              <h1 className="text-2xl">Subtotal:</h1>
              <h1 className="text-2xl font-bold">AED {subtotal}</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-2xl">Shipping:</h1>
              <h1 className="text-2xl font-bold">AED {shipping}</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-2xl">Total:</h1>
              <h1 className="text-2xl font-bold">AED {total}</h1>
            </div>
          </div>

          <FilledButton size="sm">Proceed to Checkout</FilledButton>
        </div>
      </div>
    </div>
  );
}
