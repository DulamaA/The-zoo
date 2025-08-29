import { useParams, Link } from "react-router-dom";
import ZooImage from "../components/ZooImage";
import { detailStatus, hoursSince, formatRelative } from "../utils/time";
import { useAnimal } from "../hooks/useAnimal";

// Page to show details of a single animal
export default function AnimalDetailPage() {
  const { id } = useParams();
  const { animal, loading, error, feed, refetch } = useAnimal(id);

  // Render states
  if (loading) return <section className="card">Laddar djur…</section>;
  if (error)
    return (
      <section className="card" role="alert">
        <p>{error}</p>
        <button onClick={refetch}>Försök igen</button>
      </section>
    );
  if (!animal)
    return <section className="card">Djuret kunde inte hittas.</section>;

  // Determine image source with fallback
  const imgSrc = animal.imageUrl ?? animal.image ?? "";

  // Determine feeding status
  const h = hoursSince(animal.lastFed);
  const soon = h >= 3 && h < 4;
  const ready = h >= 4 && h < 5;
  const urgent = h >= 5;
  const canFeed = ready || urgent;

  // Determine button class based on feeding urgency
  const btnClass = urgent
    ? "button btn-feed-urgent"
    : ready
    ? "button btn-feed-ready"
    : soon
    ? "button btn-feed-soon"
    : "button btn-feed-locked";

  // Get feeding status label and level
  const status = detailStatus(animal.lastFed);

  // Render the animal detail page
  return (
    <article className="card">
      <ZooImage src={imgSrc} alt={animal.name} />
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
