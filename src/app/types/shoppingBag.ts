export type ShoppingBag = {
  user_id: string;
  product_id: string;
  id: string;
  created_at: Date;
  size: number;
  quantity: number;
  product: {
    name: string;
    price: number;
    image: string;
  };
};

export type ShoppingBagOrder = {
  total_price: number;
  quantity: number;
  size: number;
  product: {
    id: string;
    price: number;
  };
};
