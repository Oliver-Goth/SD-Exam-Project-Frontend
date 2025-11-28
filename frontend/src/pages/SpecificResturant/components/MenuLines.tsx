import { Card, Text, Button } from "@fluentui/react-components";
import FavoriteStar from "./Favourite";
import { Add16Regular } from "@fluentui/react-icons";
import type { MenuItem } from "../../../entities/MenuItemsEntity";

type Props = {
  menuItems: MenuItem[];
};

export default function MenuLines({ menuItems }: Props) {
  
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {menuItems.map((item, index) => (
        <Card
          key={item.id}
          style={{
            width: "100%",
            padding: "1.5rem",
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
            position: "relative",
          }}
        >
          {/* Top-right actions */}
          <div
            style={{
              position: "absolute",
              bottom: "1rem",
              right: "1rem",
              display: "flex",
              gap: "0.5rem",
              alignItems: "center",
            }}
          >
            <FavoriteStar />
            <Button
              appearance="subtle"
              icon={<Add16Regular />}
              onClick={() => console.log(`Added ${item.name} to cart`)}
              aria-label="Add item"
              style={{ padding: 0 }}
            />
          </div>

          {/* Card content */}
          <Text weight="semibold" size={500}>
            {item.name}
          </Text>
          <Text size={200} style={{ color: "#555" }}>
            {item.description}
          </Text>
        </Card>
      ))}
    </div>
  );
}
