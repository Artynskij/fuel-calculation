import { describe, it, expect } from "vitest";
import { calculateFuel, fuelForDistance } from "../src/calc/fuel";
import { NORMS } from "../src/calc/norms";

describe("fuelForDistance", () => {
    it("0 км → 0 л", () => expect(fuelForDistance(0, 13.2)).toBe(0));
    it("отрицательные км → 0 л", () =>
        expect(fuelForDistance(-10, 13.2)).toBe(0));
    it("100 км при 13.2 л/100км → 13.2 л", () =>
        expect(fuelForDistance(100, 13.2)).toBeCloseTo(13.2));
    it("NaN → 0", () => expect(fuelForDistance(NaN, 13.2)).toBe(0));
});

describe("calculateFuel", () => {
    it("100 город + 100 трасса + 2ч холодильник + 1ч прочее (лето)", () => {
        const res = calculateFuel(
            { cityKm: 100, highwayKm: 100, fridgeHours: 2, extraHours: 1 },
            NORMS.summer,
        );
        expect(res.cityFuel).toBeCloseTo(13.2);
        expect(res.highwayFuel).toBeCloseTo(11.3);
        expect(res.fridgeFuel).toBeCloseTo(2.4);
        expect(res.extraFuel).toBeCloseTo(1.2);
        expect(res.totalFuel).toBeCloseTo(28.1);
        expect(res.totalKm).toBe(200);
    });

    it("зимой холодильник не влияет", () => {
        const res = calculateFuel(
            { cityKm: 0, highwayKm: 0, fridgeHours: 10, extraHours: 0 },
            NORMS.winter,
        );
        expect(res.fridgeFuel).toBe(0);
        expect(res.totalFuel).toBe(0);
    });

    it("все нули → все нули", () => {
        const res = calculateFuel(
            { cityKm: 0, highwayKm: 0, fridgeHours: 0, extraHours: 0 },
            NORMS.summer,
        );
        expect(res.totalFuel).toBe(0);
        expect(res.totalKm).toBe(0);
    });

    it("отрицательные значения обнуляются", () => {
        const res = calculateFuel(
            { cityKm: -50, highwayKm: -10, fridgeHours: -1, extraHours: -1 },
            NORMS.summer,
        );
        expect(res.totalFuel).toBe(0);
        expect(res.totalKm).toBe(0);
    });
});
