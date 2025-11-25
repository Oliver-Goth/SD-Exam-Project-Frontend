export default function Tracking() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff', fontFamily: 'Segoe UI, sans-serif' }}>
      {/* Header provided globally */}

      <main style={{ padding: 200 }}>
        <div style={{ display: 'flex', gap: 200 }}>
            {/* Left panel */}
            <div style={{ 
                display: "flex", 
                flexDirection: "column", 
                height: "100%", 
                justifyContent: "space-between" 
            }}>
                <div>
                    <h2>Expected Delivery</h2>
                    <p>12:34</p>
                </div>

                <div>
                    <h2>Leave a Review</h2>
                    <p>12:34</p>
                </div>
            </div>


            {/* Right panel */}
            <div style={{ flexGrow: 1, height: '600px', backgroundColor: '#e0e0e0', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                Map Placeholder
            </div>
        </div>
      </main>
    </div>
  );
}
