import { useContext } from "react";
import { Ctx, type AnimalsCtx } from "./animalsContextBase";

// Custom hook to access the Animals context
export function useAnimalsContext(): AnimalsCtx {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error("useAnimalsContext måste användas inom <AnimalsProvider>");
  return ctx;
}
