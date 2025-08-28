import { useMemo } from "react";
import type { ReactNode } from "react";
import { useAnimals } from "../hooks/useAnimals";
import { Ctx, type AnimalsCtx } from "./animalsContextBase";

export function AnimalsProvider({ children }: { children: ReactNode }) {
  const { animals, loading, error, refetch } = useAnimals();
  const value = useMemo<AnimalsCtx>(
    () => ({ animals, loading, error, refetch }),
    [animals, loading, error, refetch]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
