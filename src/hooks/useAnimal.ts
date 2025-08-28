import { useMemo, useCallback } from "react";
import { useAnimalsContext } from "../contexts/useAnimalsContext";
import type { Animal } from "../models/Animal";

export function useAnimal(id?: string | number) {
  const { animals, loading, error, refetch, feed } = useAnimalsContext();

  const animal: Animal | null = useMemo(() => {
    if (id == null) return null;
    return animals.find((a) => String(a.id) === String(id)) ?? null;
  }, [animals, id]);

  const feedOne = useCallback(() => {
    if (!animal) return;
    feed(animal.id);
  }, [animal, feed]);

  return { animal, loading, error, refetch, feed: feedOne };
}
