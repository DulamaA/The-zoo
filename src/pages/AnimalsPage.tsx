import { AnimalsProvider } from "../contexts/AnimalsContext";
import AnimalCarousel from "../components/AnimalCarousel";

export default function AnimalsPage() {
  return (
    <AnimalsProvider>
      <AnimalCarousel />
    </AnimalsProvider>
  );
}
