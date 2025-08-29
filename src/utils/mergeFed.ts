import type { Animal } from "../models/Animal";
import { getFedTime } from "./storage";

// Merges local feeding time with the API data, preferring the most recent time
export function mergeLocalFed(animal: Animal): Animal {
  const localIso = getFedTime(animal.id);
  if (!localIso) return animal;

  // Compare timestamps to determine the most recent feeding time
  const apiMs = Date.parse(animal.lastFed ?? "");
  const localMs = Date.parse(localIso);

  // If local feeding time is more recent, use it
  if (Number.isFinite(apiMs) && Number.isFinite(localMs) && localMs > apiMs) {
    return { ...animal, lastFed: new Date(localMs).toISOString() };
  }
  return animal;
}
