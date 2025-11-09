"use client";
import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [joke, setJoke] = useState(null);

  async function handleGetJoke(e) {
    e.preventDefault();
    setError("");
    setJoke(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/joke?topic=${encodeURIComponent(topic)}`);
      if (!res.ok) throw new Error("Failed to fetch a joke");
      const json = await res.json();
      setJoke(json);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1 style={{fontSize: "2rem", marginBottom: ".5rem"}}>🎭 Random Joke Cloud</h1>
      <p className="muted" style={{marginBottom: "1rem"}}>Get a fresh, family‑friendly one‑liner. Backed by a simple serverless API route (no external APIs or keys).</p>

      <form onSubmit={handleGetJoke} className="card" style={{display: "grid", gap: ".75rem"}}>
        <input className="input" placeholder="Optional: add a topic (e.g., 'code')" value={topic} onChange={(e)=>setTopic(e.target.value)} />
        <button className="btn" disabled={loading}>{loading ? "Loading..." : "Tell me a joke"}</button>
        {error && <p style={{color: "#b91c1c"}}>{error}</p>}
      </form>

      {joke && (
        <section className="card" style={{marginTop: "1rem"}}>
          <h2 style={{marginTop: 0}}>Your joke</h2>
          <p className="joke">{joke.setup} <strong>{joke.punchline}</strong></p>
          <p className="muted">Category: {joke.category}</p>
          <button className="btn" onClick={()=>navigator.clipboard.writeText(joke.setup + ' ' + joke.punchline)}>Copy</button>
        </section>
      )}
    </main>
  );
}
