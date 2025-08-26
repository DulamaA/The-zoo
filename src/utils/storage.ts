// localStorage key
const LS_KEY = "zoo-fed-times";

type MapType = Record<string | number, string>;

function readMap(): MapType {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeMap(m: MapType) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(m));
  } catch {
    /* empty */
  }
}

export function getFedTime(id: string | number): string | undefined {
  const m = readMap();
  return m[id];
}

export function setFedTime(id: string | number, iso: string) {
  const m = readMap();
  m[id] = iso;
  writeMap(m);
}
