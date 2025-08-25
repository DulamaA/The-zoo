import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Animal } from "../models/Animal";
import ZooImage from "../components/ZooImage";

const API = "https://animals.azurewebsites.net/api/animals";

export default function AnimalDetailPage() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(undefined);
        const res = await fetch(API);

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Animal[] = await res.json();

        if (cancelled) return;
        const found = data.find((a) => String(a.id) === id);

        if (!found) throw new Error("Djuret kunde inte hittas");
        setAnimal(found);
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
  }, [id]);

  if (loading) return <div className="card">Laddar djur...</div>;
  if (error) return <div className="card">{error}</div>;
  if (!animal) return <div className="card">Djuret kunde inte hittas.</div>;

  return (
    <section className="card">
      <ZooImage src={animal.imageUrl || animal.image} alt={animal.name} />

      <h1>{animal.name}</h1>
      <p>
        <strong>Latinskt namn:</strong> {animal.latinName}
      </p>
      <p>
        <strong>Födelseår:</strong> {animal.yearOfBirth}
      </p>
      <p>
        <strong>Beskrivning:</strong>{" "}
        {animal.longDescription || animal.shortDescription}
      </p>
      <p>
        <strong>Medicin:</strong> {animal.medicine || "Ingen medicin"}
      </p>
      <p>
        <strong>Senast matad:</strong> {animal.lastFed}
      </p>
    </section>
  );
}
