import type { FuelResult, FuelNorms } from "../types";

const UNIT_L = " л";
const UNIT_LITERS = " литров";
const UNIT_KM = " км";

function setValue(el: HTMLElement, value: number, unit: string): void {
    el.textContent = value.toFixed(2) + unit;
}

export function renderResult(result: FuelResult): void {
    setValue(document.getElementById("cityFuel")!, result.cityFuel, UNIT_L);
    setValue(
        document.getElementById("highwayFuel")!,
        result.highwayFuel,
        UNIT_L,
    );
    setValue(document.getElementById("fridgeFuel")!, result.fridgeFuel, UNIT_L);
    setValue(
        document.getElementById("totalFuel")!,
        result.totalFuel,
        UNIT_LITERS,
    );
    setValue(document.getElementById("totalKm")!, result.totalKm, UNIT_KM);
}

export function renderHints(norms: FuelNorms): void {
    document.querySelectorAll<HTMLElement>("[data-hint]").forEach((el) => {
        const kind = el.dataset.hint;
        if (kind === "city")
            el.textContent = `ℹ️ Расход в городе: ${norms.city} л / 100 км`;
        if (kind === "highway")
            el.textContent = `ℹ️ Расход на трассе: ${norms.highway} л / 100 км`;
        if (kind === "fridge")
            el.textContent = `ℹ️ Потребление холодильника: ${norms.fridge} л / час`;
    });
}

export function renderSeasonButtons(active: string): void {
    document
        .querySelectorAll<HTMLButtonElement>(".season-btn")
        .forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.season === active);
        });
}
