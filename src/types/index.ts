export type Season = "summer" | "winter";

export interface FuelNorms {
    city: number;
    highway: number;
    fridge: number;
    extra: number; // ← новое
}

export interface FuelInput {
    cityKm: number;
    highwayKm: number;
    fridgeHours: number;
    extraHours: number; // ← новое
}

export interface FuelResult {
    cityFuel: number;
    highwayFuel: number;
    fridgeFuel: number;
    extraFuel: number; // ← новое
    totalFuel: number;
    totalKm: number;
}
