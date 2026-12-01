import { describe, it, expect, beforeEach } from "vitest";
import { renderResult } from "../src/ui/render";
import type { FuelResult } from "../src/types";

function setupDom(): void {
    document.body.innerHTML = `
    <div id="cityFuel"></div>
    <div id="highwayFuel"></div>
    <div id="fridgeFuel"></div>
    <div id="extraFuel"></div>
    <div id="totalFuel"></div>
    <div id="totalKm"></div>
    <button class="season-btn" data-season="summer"></button>
    <button class="season-btn" data-season="winter"></button>
  `;
}

beforeEach(() => setupDom());

describe("renderResult", () => {
    it("пишет все значения с единицами", () => {
        const result: FuelResult = {
            cityFuel: 13.2,
            highwayFuel: 11.3,
            fridgeFuel: 2.4,
            extraFuel: 1.2,
            totalFuel: 27.7,
            totalKm: 200,
        };
        renderResult(result);

        expect(document.getElementById("cityFuel")!.textContent).toBe(
            "13.20 л",
        );
        expect(document.getElementById("totalFuel")!.textContent).toBe(
            "27.70 литров",
        );
        expect(document.getElementById("totalKm")!.textContent).toBe(
            "200.00 км",
        );
        expect(document.getElementById("extraFuel")!.textContent).toBe(
            "1.20 л",
        );
    });
});
