import { useMemo, useCallback } from "react";
import { useAnimalsContext } from "../contexts/useAnimalsContext";
import type { Animal } from "../models/Animal";

// Custom hook to get a single animal by ID and related actions
export function useAnimal(id?: string | number) {
  const { animals, loading, error, refetch, feed } = useAnimalsContext();

  // Memoize the found animal to avoid unnecessary recalculations
  const animal: Animal | null = useMemo(() => {
    if (id == null) return null;
    return animals.find((a) => String(a.id) === String(id)) ?? null;
  }, [animals, id]);

  // Callback to feed the animal
  const feedOne = useCallback(() => {
    if (!animal) return;
    feed(animal.id);
  }, [animal, feed]);

  return { animal, loading, error, refetch, feed: feedOne };
}
