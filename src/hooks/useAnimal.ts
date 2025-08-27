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
      if (id == null) return;
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${BASE_URL}/animals/${id}`, { signal });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const data: Animal = await res.json();
        setAnimal(mergeLocalFed(data));
      } catch (e: unknown) {
        if (e instanceof Error) {
          if (e.name !== "AbortError") setError(e.message ?? "Nätverksfel");
        } else {
          setError("Nätverksfel");
        }
      } finally {
        setLoading(false);
      }
    },
    [id]
  );

  useEffect(() => {
    const ac = new AbortController();
    load(ac.signal);
    return () => ac.abort();
  }, [load]);

  const feed = useCallback(async () => {
    if (!animal) return;
    const nowIso = new Date().toISOString();

    setAnimal({ ...animal, lastFed: nowIso });
    setFedTime(animal.id, nowIso);

    try {
      await fetch(`${BASE_URL}/animals/${animal.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lastFed: nowIso }),
      });
    } catch {
      /* ignore */
    }
  }, [animal]);

  return { animal, loading, error, refetch: () => load(), feed };
}
