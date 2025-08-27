import AnimalCarousel from "../components/AnimalCarousel";
import { useAnimals } from "../hooks/useAnimals";
import styles from "../styles/pages/AnimalsPage.module.scss";

export default function AnimalsPage() {
  const { animals, loading, error, refetch } = useAnimals();

  if (loading) return <p>Laddar…</p>;

  if (error) {
    return (
      <div role="alert">
        <p>Fel: {error}</p>
        <button onClick={refetch}>Försök igen</button>
      </div>
    );
  }

  return (
    <div /* className={styles.wrapper} */>
      <AnimalCarousel animals={animals} />
    </div>
  );
}
