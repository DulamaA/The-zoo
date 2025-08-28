import { useAnimalsContext } from "../contexts/useAnimalsContext";

export default function AnimalCarousel() {
  const { animals, loading, error, refetch } = useAnimalsContext();

  if (loading) return <p>Laddar…</p>;
  if (error)
    return (
      <div role="alert">
        <p>Fel: {error}</p>
        <button onClick={refetch}>Försök igen</button>
      </div>
    );

  return (
    <div className="carousel">
      {animals.map((a) => (
        <a key={a.id} href={`/animals/${a.id}`} className="carousel-item">
          <img src={a.imageUrl ?? a.image ?? ""} alt={a.name} />
          <div>{a.name}</div>
        </a>
      ))}
    </div>
  );
}
