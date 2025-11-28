import { Text, Card } from "@fluentui/react-components";
import { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MenuLines from "./components/MenuLines";
import { getMenuItemsByRestaurant } from "../../services/MenuItems";
import type { MenuItem } from "../../entities/MenuItemsEntity";
import { getRestaurantById } from "../../services/restaurants";

export default function SpecificRestaurant() {
  const { id } = useParams(); // restaurant id from route
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [restaurantName, setRestaurantName] = useState<string>("");

  useEffect(() => {
    if (!id) return;

    getMenuItemsByRestaurant(Number(id))
      .then(setMenuItems)
      .catch(console.error);
  }, [id]);


  useEffect(() => {

    if (!id) return;
    getRestaurantById(Number(id))
      .then((restaurant) => setRestaurantName(restaurant.name))
      .catch(console.error);
  }, [id]);


  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Header provided globally */}

      {/* Main Content */}
      <main
        style={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "5%",
        }}
      >
        <Card
          style={{
            width: "80%",
            minWidth: "400px",
            maxWidth: "1200px",
            maxHeight: "70vh",
            padding: "2rem",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            margin: "0 auto",
            overflowY: "auto", // Scroller
          }}
        >
          <Text weight="semibold" size={600} style={{ textAlign: "left" }}>
            {restaurantName}
          </Text>
          <br />

          {/* Pass menuItems as prop */}
          <MenuLines menuItems={menuItems} />
        </Card>
      </main>
    </div>
  );
}
