import type { Animal } from "../models/Animal";

// Define the state and action types for the animals reducer
export type AnimalsState = {
  animals: Animal[];
  loading: boolean;
  error: string | null;
};

// Define the possible actions for the reducer
export type AnimalsAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Animal[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "FEED_LOCAL"; payload: { id: string | number; iso: string } };

// Initial state for the animals reducer
export const initialAnimalsState: AnimalsState = {
  animals: [],
  loading: true,
  error: null,
};

// Reducer function to manage the state of animals
export function animalsReducer(
  state: AnimalsState,
  action: AnimalsAction
): AnimalsState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { animals: action.payload, loading: false, error: null };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "FEED_LOCAL": {
      const { id, iso } = action.payload;
      return {
        ...state,
        animals: state.animals.map((a) =>
          String(a.id) === String(id) ? { ...a, lastFed: iso } : a
        ),
      };
    }
    default:
      return state;
  }
}
