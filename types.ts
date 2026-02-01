
export interface Package {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  items: string[];
  color: string;
  isBestSeller?: boolean;
}

export interface StoreInfo {
  name: string;
  instagram: string;
  contact: string;
}
