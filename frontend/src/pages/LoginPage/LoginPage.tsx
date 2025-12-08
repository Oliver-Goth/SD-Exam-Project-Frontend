import { Card, Input, Label, Button, Text } from "@fluentui/react-components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/customers/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Login failed: ${response.statusText}`);
      }

      const data = await response.json();
      // Store full customer info in localStorage for later use
      try {
        localStorage.setItem('customer', JSON.stringify(data));
      } catch (e) {
        console.warn('Could not save customer in localStorage', e);
      }

      // Redirect to menu
      navigate("/menu");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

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

      <main
        style={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "10%",
          paddingTop: "10%",
        }}
      >
        <Card
          style={{
            width: "40%", // scales with screen width
            minWidth: "300px", // ensures usability on smaller screens
            height: "auto",
            padding: "3%",
            display: "flex",
            flexDirection: "column",
            gap: "2%",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            borderRadius: "12px",
            backgroundColor: "#ffffff",
          }}
        >
          <Text weight="semibold" size={700} style={{ textAlign: "center" }}>
            Sign In
            <br></br>
          </Text>

          {error && (
            <div style={{ 
              padding: '12px', 
              marginBottom: '12px', 
              backgroundColor: '#f2dede', 
              color: '#a94442',
              borderRadius: '4px'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1%" }}>
              <Label>Email</Label>
              <Input 
                placeholder="Enter your email" 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <br></br>

            <div style={{ display: "flex", flexDirection: "column", gap: "1%" }}>
              <Label>Password</Label>
              <Input 
                type="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <br></br>

            <Button
              type="submit"
              appearance="primary"
              disabled={loading}
              style={{
                marginTop: "2%",
                width: "100%",
                backgroundColor: "#1a1a1a",
                color: "#ffffff",
                padding: "1% 0",
              }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <Text
            as="span"
            size={200}
            style={{ marginTop: "1%", textAlign: "center" }}
          >
            Forgot password?
          </Text>
        </Card>
      </main>
    </div>
  );
}