import type { Restaurant } from "../entities/RestaurantEntity"; 

const BASE_URL = "/api";

const API_USER = import.meta.env.API_USER;
const API_PASSWORD = import.meta.env.API_PASSWORD;

export const getAllRestaurants = async (): Promise<Restaurant[]> => {
  const response = await fetch(`${BASE_URL}/restaurants`, {
    headers: {
      "Authorization": "Basic " + btoa(`${API_USER}:${API_PASSWORD}`)
    }
  });
  if (!response.ok) throw new Error("Failed to fetch restaurants");
  return response.json();
};


export const getRestaurantById = async (id: number): Promise<Restaurant> => {
  const response = await fetch(`${BASE_URL}/restaurants/${id}`, {
    headers: {
      "Authorization": "Basic " + btoa(`${API_USER}:${API_PASSWORD}`)
    }
  });
  if (!response.ok) throw new Error(`Failed to fetch restaurant with id ${id}`);
  return response.json();
};
