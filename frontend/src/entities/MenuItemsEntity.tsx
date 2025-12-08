import type { Restaurant } from "./RestaurantEntity";

export interface MenuItem {
  id: number;
  name: string;
  description?: string;
  price: number;
  available: boolean;
  restaurant: Restaurant;
}