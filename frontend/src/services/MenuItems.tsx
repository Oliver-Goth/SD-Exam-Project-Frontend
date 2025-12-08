import type { MenuItem } from "../entities/MenuItemsEntity";

const BASE_URL = "/api";

const API_USER = import.meta.env.VITE_API_USER;
const API_PASSWORD = import.meta.env.VITE_API_PASSWORD;

export const getMenuItemsByRestaurant = async (
  restaurantId: number
): Promise<MenuItem[]> => {
  const response = await fetch(`${BASE_URL}/menu-items/restaurant/${restaurantId}`, {
    headers: {
      "Authorization": "Basic " + btoa(`${API_USER}:${API_PASSWORD}`)
    }
  });

  if (!response.ok) {
    throw new Error("Failed to fetch menu items");
  }

  return response.json();
};
