import { useContext } from "react";
import { Ctx, type AnimalsCtx } from "./animalsContextBase";

export function useAnimalsContext(): AnimalsCtx {
  const ctx = useContext(Ctx);
  if (!ctx)
    throw new Error("useAnimalsContext måste användas inom <AnimalsProvider>");
  return ctx;
}
