import { useEffect, useState } from "react";
import type { Animal } from "../models/Animal";
import AnimalCarousel from "../components/AnimalCarousel";
import { getFedTime } from "../utils/storage";
import page from "../styles/modules/AnimalsPage.module.scss";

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
        setError(e instanceof Error ? e.message : String(e));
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
    <section className={page.section}>
      <h1 className={page.title}>Våra djur</h1>
      <div className={page.wrap}>
        <AnimalCarousel animals={animals} />
      </div>
    </section>
  );
}
