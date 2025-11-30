import { useState, useEffect } from 'react';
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

type MenuItem = {
  id: number;
  name: string;
  price?: number;
};

type Restaurant = {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  active?: boolean;
  menuItems?: MenuItem[];
};

// default placeholder while loading / if no image provided
const placeholderImg = 'https://via.placeholder.com/40';

const dietaryOptions = [
  { id: 'vegan', label: 'Vegan' },
  { id: 'glutenfree', label: 'Gluten-Free' },
  { id: 'halal', label: 'Halal' },
];

export default function MainMenu() {
  const [price, setPrice] = useState(75);
  const [priceOption, setPriceOption] = useState<'all' | 'below' | 'above'>('all');

  const [rating, setRating] = useState<number>(0);

  const [dietary, setDietary] = useState<Record<string, boolean>>({
    vegan: false,
    glutenfree: false,
    halal: false,
  });

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchRestaurants() {
      setLoading(true);
      setError(null);

      const savedAuth = sessionStorage.getItem('basicAuthHeader');

      const doFetch = async (authHeader?: string) => {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (authHeader) headers['Authorization'] = authHeader;

        try {
          const res = await fetch('/api/restaurants', { headers });
          if (res.status === 401) {
            return { status: 401 } as const;
          }
          if (!res.ok) {
            const txt = await res.text();
            return { status: res.status, body: txt } as const;
          }

          const contentType = (res.headers.get('content-type') || '').toLowerCase();
          if (contentType.includes('application/json')) {
            const data = (await res.json()) as Restaurant[];
            return { status: 200, data } as const;
          }

          // If server returned something that's not JSON (HTML, plain text), read it
          const txt = await res.text();
          // try to salvage JSON if possible
          try {
            const data = JSON.parse(txt) as Restaurant[];
            return { status: 200, data } as const;
          } catch {
            return { status: 200, body: txt } as const;
          }
        } catch (e: any) {
          return { status: 0, error: e?.message ?? String(e) } as const;
        }
      };

      let attempt = await doFetch(savedAuth ?? undefined);

      if (attempt.status === 401) {
        const user = window.prompt('Enter API username:');
        if (!user) {
          setError('Authentication required');
          setLoading(false);
          return;
        }
        const pass = window.prompt('Enter API password:');
        if (!pass) {
          setError('Authentication required');
          setLoading(false);
          return;
        }
        const header = 'Basic ' + btoa(`${user}:${pass}`);
        sessionStorage.setItem('basicAuthHeader', header);
        attempt = await doFetch(header);
      }

      if (!mounted) return;

      if (attempt.status === 200) {
        if ((attempt as any).data) {
          setRestaurants(attempt.data ?? []);
          setError(null);
        } else {
          // server returned 200 but non-JSON body
          const body = String((attempt as any).body ?? '').trim();
          setRestaurants([]);
          setError(
            body
              ? `Server returned non-JSON response. First 200 chars: ${body.slice(0, 200)}`
              : 'Server returned 200 with empty/non-JSON body.'
          );
        }
      } else if (attempt.status === 0) {
        setError(`Network error: ${attempt.error}`);
      } else {
        setError(`Request failed (${attempt.status}): ${String((attempt as any).body ?? '')}`);
      }

      setLoading(false);
    }

    fetchRestaurants();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'Segoe UI, sans-serif' }}>
      {/* Header provided globally */}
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
                      onChange={(_, checked) =>
                        setDietary({ ...dietary, [d.id]: checked ?? false })
                      }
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
              {loading && <div>Loading restaurants...</div>}
              {error && <div style={{ color: 'red' }}>{error}</div>}
              {!loading && !error && restaurants.length === 0 && (
                <div>No restaurants available.</div>
              )}

              {restaurants.map((r) => (
                <div
                  key={r.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 16,
                    backgroundColor: '#f0f0f0',
                    borderRadius: 8,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <img
                      src={placeholderImg}
                      alt={r.name}
                      style={{ width: 40, height: 40, borderRadius: '50%' }}
                    />
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 500 }}>{r.name}</div>
                      {r.address && (
                        <div style={{ fontSize: '0.85rem', color: '#666' }}>{r.address}</div>
                      )}
                    </div>
                  </div>
                  <Checkbox checked={!!r.active} label={r.active ? 'Open' : 'Closed'} />
                </div>
              ))}
            </Stack>
          </section>
        </div>
      </main>
    </div>
  );
}
