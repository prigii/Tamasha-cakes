export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Cake {
  id: string;
  name: string;
  description: string;
  price: number; // in KES
  category: 'wedding' | 'birthday' | 'corporate' | 'occasional';
  image: string;
  rating: number;
  ingredients: string[];
  reviews: Review[];
}

export interface CartItem extends Cake {
  quantity: number;
}

export interface OrderDetails {
  name: string;
  phone: string; // M-Pesa requirement
  address: string;
  instructions: string;
  deliveryDate: string;
}

export enum ViewState {
  HOME = 'HOME',
  CHECKOUT = 'CHECKOUT',
  SUCCESS = 'SUCCESS'
}