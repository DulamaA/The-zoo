import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Animal } from "../models/Animal";
import ZooImage from "../components/ZooImage";

const API = "https://animals.azurewebsites.net/api/animals";

export default function AnimalsPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(API);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Animal[] = await res.json();
        if (!cancelled) setAnimals(data);
      } catch (e: unknown) {
        setError(
          typeof e === "object" && e !== null && "message" in e
            ? String((e as { message: unknown }).message)
            : String(e)
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <section className="card">Laddar djur…</section>;
  if (error)
    return <section className="card">Kunde inte hämta djur: {error}</section>;

  return (
    <section>
      <h1>Våra djur</h1>
      <div
        className="grid"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))" }}
      >
        {animals.map((a) => {
          const img = a.imageUrl || a.image || a.imageURL;
          return (
            <Link key={a.id} className="card" to={`/animals/${a.id}`}>
              <ZooImage src={img} alt={a.name} />
              <h3 style={{ margin: "8px 0 4px" }}>{a.name}</h3>
              <p style={{ color: "#64748b", margin: 0 }}>
                {a.shortDescription || a.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
