import { useEffect, useState, useCallback } from "react";
import type { Animal } from "../models/Animal";
import { mergeLocalFed } from "../utils/mergeFed";
import { setFedTime } from "../utils/storage";

const BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ??
  "";

export function useAnimal(id?: string | number) {
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (signal?: AbortSignal) => {
      if (id == null) {
        setAnimal(null);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${BASE_URL}/animals`, { signal });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const data: Animal[] = await res.json();

        const found = data.find((a) => String(a.id) === String(id)) ?? null;
        if (!found) {
          setAnimal(null);
          setError("Djuret kunde inte hittas");
          return;
        }
        setAnimal(mergeLocalFed(found));
      } catch (e: unknown) {
        const name = e instanceof Error && "name" in e ? e.name : undefined;
        if (name === "AbortError") return;
        setError(e instanceof Error ? e.message : "Nätverksfel");
      }
    },
    [id]
  );

  useEffect(() => {
    const ac = new AbortController();
    load(ac.signal);
    return () => ac.abort();
  }, [load]);

  const feed = useCallback(() => {
    setAnimal((prev) => {
      if (!prev) return prev;
      const nowIso = new Date().toISOString();
      setFedTime(prev.id, nowIso);
      return { ...prev, lastFed: nowIso };
    });
  }, []);

  return { animal, loading, error, refetch: () => load(), feed };
}
