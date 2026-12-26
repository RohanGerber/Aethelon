export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Earrings' | 'Rings' | 'Necklaces' | 'Chains' | 'Bracelets' | 'Bracelets and Watches' | 'Accessories';
  description: string;
  images: string[];
  materials: string[];
  isBestSeller?: boolean;
  isNew?: boolean;
  hideFromShopAll?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = Product['category'] | 'Shop All';
