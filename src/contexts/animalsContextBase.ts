import { createContext } from "react";
import type { Animal } from "../models/Animal";

export type AnimalsCtx = {
  animals: Animal[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
};

export const Ctx = createContext<AnimalsCtx | undefined>(undefined);
