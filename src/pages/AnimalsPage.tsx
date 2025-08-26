import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Animal } from "../models/Animal";
import ZooImage from "../components/ZooImage";
import { listStatus, formatRelative } from "../utils/time";
import { getFedTime } from "../utils/storage";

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

        // Slå ihop med lokala matningstider från localStorage
        const merged = data.map((a) => {
          const localFed = getFedTime(a.id);
          const lastFed =
            localFed && (!a.lastFed || new Date(localFed) > new Date(a.lastFed))
              ? localFed
              : a.lastFed;
          return { ...a, lastFed };
        });

        if (!cancelled) setAnimals(merged);
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError(String(e));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const STATUS_TEXT: Record<"ok" | "soon" | "hungry", string> = {
    ok: "✅ Mätt",
    soon: "⏳ Snart hungrig",
    hungry: "🍽️ Behöver mat nu",
  };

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

          const s = listStatus(a.lastFed);

          return (
            <Link key={a.id} className="card" to={`/animals/${a.id}`}>
              <ZooImage src={img} alt={a.name} />
              <h3 style={{ margin: "8px 0 4px" }}>{a.name}</h3>

              <p style={{ margin: 0 }}>{STATUS_TEXT[s.level]}</p>

              <p style={{ color: "#64748b", margin: ".25rem 0 0" }}>
                {a.shortDescription || a.description}
              </p>
              <p
                style={{
                  color: "#94a3b8",
                  margin: ".25rem 0 0",
                  fontSize: ".85rem",
                }}
              >
                Senast matad: {formatRelative(a.lastFed)}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
