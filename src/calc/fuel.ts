import type { FuelInput, FuelNorms, FuelResult } from "../types";

export function fuelForDistance(km: number, litersPer100km: number): number {
    if (!Number.isFinite(km) || km <= 0) return 0;
    return (km / 100) * litersPer100km;
}

export function calculateFuel(input: FuelInput, norms: FuelNorms): FuelResult {
    const cityKm = Math.max(
        0,
        Number.isFinite(input.cityKm) ? input.cityKm : 0,
    );
    const highwayKm = Math.max(
        0,
        Number.isFinite(input.highwayKm) ? input.highwayKm : 0,
    );
    const fridgeHours = Math.max(
        0,
        Number.isFinite(input.fridgeHours) ? input.fridgeHours : 0,
    );
    const extraHours = Math.max(
        0,
        Number.isFinite(input.extraHours) ? input.extraHours : 0,
    );

    const cityFuel = fuelForDistance(cityKm, norms.city);
    const highwayFuel = fuelForDistance(highwayKm, norms.highway);
    const fridgeFuel = fridgeHours * norms.fridge;
    const extraFuel = extraHours * norms.extra;

    return {
        cityFuel,
        highwayFuel,
        fridgeFuel,
        extraFuel,
        totalFuel: cityFuel + highwayFuel + fridgeFuel + extraFuel,
        totalKm: cityKm + highwayKm,
    };
}
