// Utility functions for handling time-related operations

// Calculate hours since a given ISO timestamp
export function hoursSince(iso?: string) {
  if (!iso) return Number.POSITIVE_INFINITY;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return Number.POSITIVE_INFINITY;
  return (Date.now() - t) / 36e5;
}

// Format a given ISO timestamp into a relative time string
export function formatRelative(iso?: string) {
  if (!iso) return "okänt";
  const ms = Date.now() - new Date(iso).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return "just nu";
  if (m < 60) return `${m} min sedan`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h sedan`;
  const d = Math.floor(h / 24);
  return `${d} d sedan`;
}

// Determine feeding status based on hours since last fed
export function detailStatus(lastFed?: string) {
  const h = hoursSince(lastFed);
  if (h >= 4) return { level: "hungry" as const, label: "Hungrig - mata nu!" };
  if (h >= 3) return { level: "soon" as const, label: "Snart hungrig" };
  return { level: "ok" as const, label: "Mätt" };
}

// Determine list status based on hours since last fed
export function listStatus(lastFed?: string) {
  const h = hoursSince(lastFed);
  if (h >= 5) return { level: "hungry" as const, label: "Behöver mat nu" };
  if (h >= 3) return { level: "soon" as const, label: "Snart hungrig" };
  return { level: "ok" as const, label: "Mätt" };
}
