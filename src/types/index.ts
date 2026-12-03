export interface Product {
  id: number;
  title: string;
  category?: string;
  price: string;
  priceNum: number;
  comparePrice?: string | null;
  image: string;
  hoverImage?: string;
  inStock?: boolean;
  sku?: string;
  notes?: string;
  slug?: string;
  url?: string;
  createdAt?: string;
}

export interface PDPNoteItem {
  name: string;
  img: string;
}

export interface PDPProductDetail {
  id: number;
  slug: string;
  title: string;
  price: string;
  priceNum: number;
  brand: string;
  gender: string;
  barcode: string;
  size: string;
  inStock: boolean;
  viewingCount: number;
  image: string;
  images: string[];
  notes: {
    top: PDPNoteItem[];
    middle: PDPNoteItem[];
    base: PDPNoteItem[];
  };
  description: string;
  scentStory: string;
  aromaProfile: string;
  frequentlyBoughtTogether: {
    id: number;
    title: string;
    price: string;
    priceNum: number;
    image: string;
    checked?: boolean;
  }[];
}

export interface CartItem {
  id: number;
  title: string;
  price: string;
  priceNum: number;
  image: string;
  qty: number;
}
