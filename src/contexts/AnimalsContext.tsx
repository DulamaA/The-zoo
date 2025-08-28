import {
  useEffect,
  useMemo,
  useReducer,
  useCallback,
  type ReactNode,
} from "react";
import { Ctx, type AnimalsCtx } from "./animalsContextBase";
import {
  animalsReducer,
  initialAnimalsState,
} from "../reducers/animalsReducer";
import { mergeLocalFed } from "../utils/mergeFed";
import { setFedTime } from "../utils/storage";
import type { Animal } from "../models/Animal";

function isAbortError(err: unknown): boolean {
  if (err instanceof DOMException) return err.name === "AbortError";
  if (typeof err === "object" && err !== null && "name" in err) {
    const n = (err as { name?: unknown }).name;
    return n === "AbortError";
  }
  return false;
}

const BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ??
  "";

export function AnimalsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(animalsReducer, initialAnimalsState);

  const load = useCallback(async (signal?: AbortSignal) => {
    dispatch({ type: "FETCH_START" });
    try {
      const res = await fetch(`${BASE_URL}/animals`, { signal });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const data = (await res.json()) as Animal[];
      const merged = data.map(mergeLocalFed);
      dispatch({ type: "FETCH_SUCCESS", payload: merged });
    } catch (e: unknown) {
      if (isAbortError(e)) return;
      dispatch({
        type: "FETCH_ERROR",
        payload: e instanceof Error ? e.message : "Nätverksfel",
      });
    }
  }, []);

  useEffect(() => {
    const ac = new AbortController();
    load(ac.signal);
    return () => ac.abort();
  }, [load]);

  const refetch = useCallback(() => {
    void load();
  }, [load]);

  const feed = useCallback<AnimalsCtx["feed"]>((id, whenIso) => {
    const iso = whenIso ?? new Date().toISOString();
    setFedTime(id, iso);
    dispatch({ type: "FEED_LOCAL", payload: { id, iso } });
  }, []);

  const value = useMemo<AnimalsCtx>(
    () => ({
      animals: state.animals,
      loading: state.loading,
      error: state.error,
      refetch,
      feed,
    }),
    [state.animals, state.loading, state.error, refetch, feed]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
