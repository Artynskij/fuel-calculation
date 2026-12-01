import type { FuelNorms, Season } from "../types";

export const NORMS: Record<Season, FuelNorms> = {
    summer: { city: 13.2, highway: 11.3, fridge: 1.2, extra: 1.2 },
    winter: { city: 13.2, highway: 11.3, fridge: 1.2, extra: 1.2 }, // пока копия лета, заменим на этапе 3
};

export const DEFAULT_SEASON: Season = "summer";
