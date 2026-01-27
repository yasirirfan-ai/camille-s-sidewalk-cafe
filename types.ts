
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Wraps' | 'Sandwiches' | 'Salads' | 'Smoothies' | 'Breakfast';
  image: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BusinessInfo {
  name: string;
  aka: string;
  phone: string;
  address: string;
  website: string;
  hours: {
    [key: string]: string;
  };
  yearsInBusiness: number;
  slogan: string;
}
