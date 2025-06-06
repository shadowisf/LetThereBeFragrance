export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  size: number;
  created_at: Date;
  product: {
    id: string;
    name: string;
  };
};

export type Order = {
  id: string;
  user_id: string;
  status: string;
  total_price: number;
  created_at: Date;
  order_item: OrderItem[];
};

export type OrderCheckout = {
  name: string;
  image: string;
  price: number;
  quantity: number;
};
