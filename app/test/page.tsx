"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function HomePage() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    axios
      .get(`${API_URL}/vehicles`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Response from localhost:8080</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
