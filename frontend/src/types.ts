export type GsmOption = {
  id: number;
  value: number;
  label: string;
  pricePerSqFt: number;
};

export type ColorOption = {
  id: number;
  name: string;
  hexCode: string;
};

export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  basePrice: number;
  image: string;
  images: string[];
  colors: string[];
  gsmOptions: number[];
  sizes: string[];
  specs: string[];
  popular?: boolean;
};

export type OrderSummary = {
  productName: string;
  gsm: number;
  color: string;
  length: number;
  width: number;
  quantity: number;
  calculatedPrice: number;
};

