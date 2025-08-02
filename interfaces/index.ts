export interface Address {
  city: string;
  country: string;
}

export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface PropertyProps {
  name: string;
  rating: number;
  address: Address;
  image: string; // primary image
  images?: string[]; // additional images
  description: string;
  category: string[]; // amenities
  host?: {
    name: string;
    avatar: string;
    about: string;
  };
  reviews?: Review[];
  pricePerNight: number;
}
