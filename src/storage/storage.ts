import type { Season } from "../types";
import { DEFAULT_SEASON } from "../calc/norms";

const KEY = {
    season: "fuel_calculator_season",
    inputs: "fuel_calculator_data",
} as const;

export function loadSeason(): Season {
    const raw = localStorage.getItem(KEY.season);
    return raw === "winter" || raw === "summer" ? raw : DEFAULT_SEASON;
}

export function saveSeason(season: Season): void {
    localStorage.setItem(KEY.season, season);
}

export interface StoredInputs {
    city: string;
    highway: string;
    fridge: string;
}

export function loadInputs(): StoredInputs | null {
    const raw = localStorage.getItem(KEY.inputs);
    if (!raw) return null;
    try {
        const parsed = JSON.parse(raw) as Partial<StoredInputs>;
        if (
            typeof parsed.city === "string" &&
            typeof parsed.highway === "string" &&
            typeof parsed.fridge === "string"
        ) {
            return {
                city: parsed.city,
                highway: parsed.highway,
                fridge: parsed.fridge,
            };
        }
        return null;
    } catch {
        return null;
    }
}

export function saveInputs(inputs: StoredInputs): void {
    localStorage.setItem(KEY.inputs, JSON.stringify(inputs));
}
