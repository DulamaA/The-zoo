import { useEffect, useState, useCallback, useMemo } from "react";
import type { Animal } from "../models/Animal";
import { mergeLocalFed } from "../utils/mergeFed";

const BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ??
  "";

export function useAnimals() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/animals`, { signal });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const data: Animal[] = await res.json();
      setAnimals(data.map(mergeLocalFed));
    } catch (e: unknown) {
      if ((e as Error)?.name !== "AbortError") {
        setError(e instanceof Error ? e.message : "Nätverksfel");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const ac = new AbortController();
    load(ac.signal);
    return () => ac.abort();
  }, [load]);

  const refetch = useCallback(() => {
    const ac = new AbortController();

    void load(ac.signal);
    return () => ac.abort();
  }, [load]);

  const overview = useMemo(() => ({ count: animals.length }), [animals]);

  return { animals, loading, error, refetch, overview };
}
