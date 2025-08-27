import type { Animal } from "../models/Animal";

function getLocalFedMs(id: number | string): number | null {
  const raw = localStorage.getItem(`fed:${id}`);
  if (!raw) return null;
  const ms = Number(raw);
  return Number.isFinite(ms) ? ms : null;
}

export function mergeLocalFed(animal: Animal): Animal {
  const localMs = getLocalFedMs(animal.id);
  if (!localMs) return animal;

  const apiMs = animal.lastFed ? Date.parse(animal.lastFed) : NaN;
  if (Number.isFinite(apiMs) && localMs > apiMs) {
    return { ...animal, lastFed: new Date(localMs).toISOString() };
  }
  return animal;
}
