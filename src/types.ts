export type Language = 'uz' | 'ru' | 'en';

export type Theme = 'light' | 'dark';

export type CategoryId =
  | 'all'
  | 'burgers'
  | 'pizzas'
  | 'lavash'
  | 'hotdogs'
  | 'snacks'
  | 'sets'
  | 'drinks';

export interface UserProfile {
  fullName: string;
  phone: string;
}

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
  imageOrigin?: string;
  imageScale?: number;
  highlight?: LocalizedText;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type PaymentMethod = 'cash' | 'card';

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  total: number;
  createdAt: string;
}

export interface MarqueeBannerItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  tag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  accent: 'red' | 'orange' | 'amber';
}
