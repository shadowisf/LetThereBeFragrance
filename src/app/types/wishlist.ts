import { Fragrance } from "./fragrance";

export type Wishlist = {
  user_id: string;
  product_id: string;
  created_at: Date;
  product: Fragrance;
};
