import { getAllRestaurants } from "../../services/restaurants";
import type { Restaurant } from "../../entities/RestaurantEntity";
import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";



import {
  Checkbox,
  Slider,
  Pivot,
  PivotItem,
  Stack,
  ChoiceGroup,
  initializeIcons,
} from '@fluentui/react';

initializeIcons();

const dietaryOptions = [
  { id: 'vegan', label: 'Vegan' },
  { id: 'glutenfree', label: 'Gluten-Free' },
  { id: 'halal', label: 'Halal' },
];

const images = [
  'https://via.placeholder.com/40',
  'https://via.placeholder.com/40/FF0000',
  'https://via.placeholder.com/40/00FF00',
  'https://via.placeholder.com/40/0000FF',
];

export default function MainMenu() {

  const nav = useNavigate();
  
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [price, setPrice] = useState(75);
  const [priceOption, setPriceOption] = useState<'all' | 'below' | 'above'>('all');
  const [rating, setRating] = useState<number>(0);
  
  const [dietary, setDietary] = useState<Record<string, boolean>>({
    vegan: false,
    glutenfree: false,
    halal: false,
  });

  useEffect(() => {
    getAllRestaurants()
      .then((data: Restaurant[]) => {
        setRestaurants(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Style and layout
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'Segoe UI, sans-serif' }}>
      <main style={{ padding: 32 }}>
        <div style={{ display: 'flex', gap: 32 }}>
          <aside
            style={{
              width: 300,
              padding: 16,
              borderRadius: 8,
              backgroundColor: '#f5f5f5',
              boxShadow: 'inset 0 0 5px rgba(0,0,0,0.05)',
            }}
          >
            <Stack tokens={{ childrenGap: 20 }}>
              <div>
                <h3>Open Now</h3>
                <Checkbox label="Only show open restaurants" />
              </div>

              <div>
                <h3>Price</h3>
                <Slider
                  label={`Max Price: DKK. ${price}`}
                  min={0}
                  max={150}
                  step={1}
                  value={price}
                  onChange={setPrice}
                />
                <ChoiceGroup
                  selectedKey={priceOption}
                  options={[
                    { key: 'all', text: 'Show All' },
                    { key: 'below', text: 'Below' },
                    { key: 'above', text: 'Above' },
                  ]}
                  onChange={(_, option) => setPriceOption(option!.key as 'all' | 'below' | 'above')}
                  styles={{ root: { marginTop: 10 } }}
                />
              </div>

              <div>
                <h3>Rating</h3>
                <ChoiceGroup
                  selectedKey={rating.toString()}
                  options={[
                    { key: '5', text: '★★★★★' },
                    { key: '4', text: '★★★★' },
                    { key: '3', text: '★★★' },
                    { key: '2', text: '★★' },
                    { key: '1', text: '★' },
                  ]}
                  onChange={(_, option) => setRating(parseInt(option!.key))}
                  styles={{ root: { marginTop: 10 } }}
                />
              </div>

              <div>
                <h3>Dietary</h3>
                <Stack tokens={{ childrenGap: 8 }}>
                  {dietaryOptions.map((d) => (
                    <Checkbox
                      key={d.id}
                      label={d.label}
                      checked={dietary[d.id]}
                      onChange={(_, checked) => setDietary({ ...dietary, [d.id]: checked ?? false })}
                    />
                  ))}
                </Stack>
              </div>
            </Stack>
          </aside>

          <section style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
              <Pivot>
                <PivotItem headerText="All" />
                <PivotItem headerText="Pizza" />
                <PivotItem headerText="Salads" />
                <PivotItem headerText="Pasta" />
              </Pivot>
            </div>

            <Stack tokens={{ childrenGap: 16 }}>
              {restaurants.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => nav(`/specific-restaurant/${item.id}`)} 
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 16,
                    backgroundColor: '#f0f0f0',
                    borderRadius: 8,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                    cursor: "pointer" // ✅ optional but helpful
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <img
                      src={images[index % images.length]}
                      alt={item.name}
                      style={{ width: 40, height: 40, borderRadius: '50%' }}
                    />
                    <span style={{ fontSize: '1rem', fontWeight: 500 }}>
                      {item.name} - {item.address}
                    </span>
                  </div>
                  <Checkbox />
                </div>
              ))}
            </Stack>
          </section>
        </div>
      </main>
    </div>
  );
}
