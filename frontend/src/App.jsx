import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "https://nimbuslab-i5dt.onrender.com";

export default function App() {
  const [health, setHealth] = useState("Checking...");
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("123");
  const [result, setResult] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((r) => r.text())
      .then(setHealth)
      .catch((e) => setHealth(e.message));
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    setResult(await res.text());
  }

  return (
    <main style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>NimbusLab</h1>
      <p>Backend health: {health}</p>
      <form onSubmit={handleLogin}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit">Login</button>
      </form>
      <pre>{result}</pre>
    </main>
  );
}