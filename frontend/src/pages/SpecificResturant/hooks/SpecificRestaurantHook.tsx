import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMenuItemsByRestaurant } from "../../../services/MenuItems";
import type { MenuItem } from "../../../entities/MenuItemsEntity";
import MenuLines from "../components/MenuLines";


export default function SpecificRestaurant() {
  
  const { id } = useParams();
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    if (!id) return;

    getMenuItemsByRestaurant(Number(id))
      .then(setItems)
      .catch(console.error);
  }, [id]);

  return <MenuLines menuItems={items} />;
}

