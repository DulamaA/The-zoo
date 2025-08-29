// localStorage key
const LS_KEY = "zoo-fed-times";

type MapType = Record<string | number, string>;

// Read and write feeding times map from/to localStorage
function readMap(): MapType {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "{}");
  } catch {
    return {};
  }
}

// Write the feeding times map to localStorage
function writeMap(m: MapType) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(m));
  } catch {
    /* empty */
  }
}

// Get the feeding time for a specific animal by ID
export function getFedTime(id: string | number): string | undefined {
  const m = readMap();
  return m[id];
}

// Set the feeding time for a specific animal by ID
export function setFedTime(id: string | number, iso: string) {
  const m = readMap();
  m[id] = iso;
  writeMap(m);
}
