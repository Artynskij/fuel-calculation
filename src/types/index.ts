export type Season = "summer" | "winter";

export interface FuelNorms {
    city: number; // л / 100 км
    highway: number; // л / 100 км
    fridge: number; // л / час
}

export interface FuelInput {
    cityKm: number;
    highwayKm: number;
    fridgeHours: number;
}

export interface FuelResult {
    cityFuel: number;
    highwayFuel: number;
    fridgeFuel: number;
    totalFuel: number;
    totalKm: number;
}
