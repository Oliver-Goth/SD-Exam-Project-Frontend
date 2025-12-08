import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Simple helper: linear interpolate between two lat/lng
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function useInterpolatedPosition(route: [number, number][], speedKmh = 30) {
  // route: array of [lat, lng]
  const [pos, setPos] = useState<[number, number]>(route[0]);

  useEffect(() => {
    if (!route || route.length < 2) return;

    // compute total distance (approx) in meters using simple euclidean on lat/lng degrees converted
    const R = 6371000; // meters
    function toRad(v: number) {
      return (v * Math.PI) / 180;
    }
    function segmentDistance(a: [number, number], b: [number, number]) {
      const lat1 = toRad(a[0]);
      const lat2 = toRad(b[0]);
      const dLat = toRad(b[0] - a[0]);
      const dLon = toRad(b[1] - a[1]);
      const aa = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
      return R * c;
    }

    const segments = route.map((_, i) => (i < route.length - 1 ? segmentDistance(route[i], route[i + 1]) : 0));
    const total = segments.reduce((s, x) => s + x, 0);
    if (total === 0) return;

    // speed km/h -> m/s
    const speedMs = (speedKmh * 1000) / 3600;
    let traveled = 0;
    let t0 = performance.now();
    let rafId = 0;

    function step(now: number) {
      const dt = (now - t0) / 1000; // seconds
      t0 = now;
      traveled += speedMs * dt;
      const frac = Math.min(traveled / total, 1);

      // find which segment
      let acc = 0;
      let idx = 0;
      while (idx < segments.length - 1 && acc + segments[idx] < traveled) {
        acc += segments[idx];
        idx++;
      }
      const segT = Math.max(0, Math.min(1, (traveled - acc) / Math.max(1e-6, segments[idx])));
      const a = route[idx];
      const b = route[idx + 1] ?? route[idx];
      const lat = lerp(a[0], b[0], segT);
      const lng = lerp(a[1], b[1], segT);
      setPos([lat, lng]);

      if (frac < 1) rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [route, speedKmh]);

  return pos;
}

function FitBounds({ bounds }: { bounds: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (!map || !bounds || bounds.length === 0) return;
    map.fitBounds(bounds as any, { padding: [50, 50] });
  }, [map, bounds]);
  return null;
}

export default function Tracking() {
  // For demo: mock order -> restaurant/customer coordinates
  // In a real app you'd fetch these from the backend by order id
  const mockOrder = useMemo(() => ({
    id: 'demo-123',
    restaurant: [51.5074, -0.1278] as [number, number], // London
    customer: [51.5155, -0.0722] as [number, number], // East of London
  }), []);

  // Create a simple two-point route (could be replaced by real route polyline from a routing API)
  const route: [number, number][] = useMemo(() => [mockOrder.restaurant, mockOrder.customer], [mockOrder]);

  const agentPos = useInterpolatedPosition(route, 30); // 30 km/h

  // ETA estimate (rough) using haversine
  function haversine(a: [number, number], b: [number, number]) {
    const R = 6371; // km
    const toRad = (v: number) => (v * Math.PI) / 180;
    const dLat = toRad(b[0] - a[0]);
    const dLon = toRad(b[1] - a[1]);
    const lat1 = toRad(a[0]);
    const lat2 = toRad(b[0]);
    const aa = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
    return R * c; // km
  }

  const distanceKm = haversine(mockOrder.restaurant, mockOrder.customer);
  const etaMinutes = Math.round((distanceKm / 30) * 60); // assume 30 km/h

  const bounds = [mockOrder.restaurant, mockOrder.customer, agentPos];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff', fontFamily: 'Segoe UI, sans-serif' }}>
      <main style={{ padding: 24 }}>
        <div style={{ display: 'flex', gap: 24 }}>
          <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
              <h3>Order ID</h3>
              <div>{mockOrder.id}</div>
            </div>

            <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
              <h3>Expected Delivery</h3>
              <div>{etaMinutes} min ({distanceKm.toFixed(2)} km)</div>
            </div>

            <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
              <h3>Status</h3>
              <div>Driver en route</div>
            </div>

            <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
              <h3>Actions</h3>
              <button style={{ marginRight: 8 }}>Contact Driver</button>
              <button>Cancel</button>
            </div>
          </div>

          <div style={{ flexGrow: 1, height: 600, borderRadius: 8, overflow: 'hidden' }}>
            <MapContainer {...({ center: route[0], zoom: 13, style: { height: '100%', width: '100%' } } as any)}>
              <FitBounds bounds={bounds as any} />
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

              {/* route */}
              <Polyline {...({ positions: route as any, pathOptions: { color: '#3b82f6', weight: 6 } } as any)} />

              {/* restaurant */}
              <CircleMarker {...({ center: mockOrder.restaurant, radius: 8, pathOptions: { color: '#0ea5a4' } } as any)} />

              {/* customer */}
              <CircleMarker {...({ center: mockOrder.customer, radius: 8, pathOptions: { color: '#16a34a' } } as any)} />

              {/* delivery agent */}
              <CircleMarker {...({ center: agentPos, radius: 6, pathOptions: { color: '#f59e0b' } } as any)} />
            </MapContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
