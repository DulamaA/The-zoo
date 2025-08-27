import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Animal } from "../models/Animal";
import ZooImage from "../components/ZooImage";
import { detailStatus, hoursSince, formatRelative } from "../utils/time";
import { getFedTime, setFedTime } from "../utils/storage";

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
        if (!res.ok) throw new Error("Kunde inte hämta djurdata.");
        const animals: Animal[] = await res.json();
        if (cancelled) return;

        const found = animals.find((a) => String(a.id) === String(id));
        if (!found) {
          if (!cancelled) setAnimal(null);
          return;
        }

        const localFed = getFedTime(found.id);
        const lastFed =
          localFed &&
          (!found.lastFed || new Date(localFed) > new Date(found.lastFed))
            ? localFed
            : found.lastFed;

        if (!cancelled) setAnimal({ ...found, lastFed });
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : String(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <section className="card">Laddar djur…</section>;
  if (error) return <section className="card">{error}</section>;
  if (!animal)
    return <section className="card">Djuret kunde inte hittas.</section>;

  const h = hoursSince(animal.lastFed);
  const soon = h >= 3 && h < 4;
  const ready = h >= 4 && h < 5;
  const urgent = h >= 5;

  const canFeed = ready || urgent;

  const btnClass = urgent
    ? "button btn-feed-urgent"
    : ready
    ? "button btn-feed-ready"
    : soon
    ? "button btn-feed-soon"
    : "button btn-feed-locked";

  function feed() {
    setAnimal((prev) => {
      if (!prev) return prev;
      const now = new Date().toISOString();
      setFedTime(prev.id, now);
      return { ...prev, lastFed: now };
    });
  }

  const status = detailStatus(animal.lastFed);

  return (
    <article className="card">
      <ZooImage src={animal.imageUrl || animal.image} alt={animal.name} />
      <h1>{animal.name}</h1>

      <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
        {animal.latinName && (
          <span className="badge ok">Latinskt: {animal.latinName}</span>
        )}
        {typeof animal.yearOfBirth === "number" && (
          <span className="badge ok">Födelseår: {animal.yearOfBirth}</span>
        )}
        {animal.medicine && (
          <span className="badge ok">Medicin: {animal.medicine}</span>
        )}
      </div>

      <p style={{ color: "#475569" }}>
        {animal.longDescription || animal.shortDescription}
      </p>
      <p style={{ color: "#64748b", marginTop: ".5rem" }}>
        Senast matad: {formatRelative(animal.lastFed)}
      </p>

      {soon && (
        <div
          className="card"
          style={{
            background: "#fffbeb",
            borderColor: "#fde68a",
            color: "#92400e",
            marginTop: "1rem",
          }}
        >
          Det här djuret börjar bli hungrigt. Snart dags att mata.
        </div>
      )}
      {urgent && (
        <div
          className="card"
          style={{
            background: "#fef2f2",
            borderColor: "#fecaca",
            color: "#991b1b",
            marginTop: "1rem",
          }}
        >
          Djuret är i stort behov av mat. Mata nu.
        </div>
      )}

      <div
        style={{
          display: "flex",
          gap: ".5rem",
          alignItems: "center",
          marginTop: "1rem",
        }}
      >
        <button className={btnClass} onClick={feed} disabled={!canFeed}>
          Mata
        </button>
        {!canFeed && (
          <span style={{ color: "#64748b" }}>
            Knappen blir aktiv 4h efter senaste matning.
          </span>
        )}
        <span
          className={`badge ${status.level}`}
          style={{ marginLeft: "auto" }}
        >
          {status.label}
        </span>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <Link to="/animals">← Tillbaka till djuren</Link>
      </div>
    </article>
  );
}
