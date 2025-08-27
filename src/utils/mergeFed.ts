import type { Animal } from "../models/Animal";
import { getFedTime } from "./storage";

export function mergeLocalFed(animal: Animal): Animal {
  const localIso = getFedTime(animal.id);
  if (!localIso) return animal;

  const apiMs = Date.parse(animal.lastFed ?? "");
  const localMs = Date.parse(localIso);

  if (Number.isFinite(apiMs) && Number.isFinite(localMs) && localMs > apiMs) {
    return { ...animal, lastFed: new Date(localMs).toISOString() };
  }
  return animal;
}
