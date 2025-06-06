export type Fragrance = {
  id: string;
  created_at: Date;
  name: string;
  price: number;
  concentration: string;
  stocks: number;
  reviews: {
    rating: number;
  };
  description: string;
  sales: number;
  image: string;
  gender: string;
  metadata: {
    collection: string;
    offer: string;
  };
};
