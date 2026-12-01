import type { FuelResult, FuelNorms } from "../types";

function setValue(el: HTMLElement | null, value: number, unit: string): void {
    if (el) el.textContent = value.toFixed(2) + unit;
}

export function renderResult(result: FuelResult): void {
    setValue(document.getElementById("cityFuel"), result.cityFuel, " л");
    setValue(document.getElementById("highwayFuel"), result.highwayFuel, " л");
    setValue(document.getElementById("fridgeFuel"), result.fridgeFuel, " л");
    setValue(document.getElementById("extraFuel"), result.extraFuel, " л");
    setValue(document.getElementById("totalFuel"), result.totalFuel, " литров");
    setValue(document.getElementById("totalKm"), result.totalKm, " км");
}

export function renderHints(norms: FuelNorms): void {
    const text: Record<string, string> = {
        city: `Расход в городе: ${norms.city} л / 100 км`,
        highway: `Расход на трассе: ${norms.highway} л / 100 км`,
        fridge: `Потребление холодильника: ${norms.fridge} л / час`,
        extra: `Расход: ${norms.extra} л / час`,
    };

    document.querySelectorAll<HTMLElement>("[data-hint]").forEach((el) => {
        const kind = el.dataset.hint;
        const target = el.querySelector<HTMLElement>("[data-hint-text]");
        if (target && kind && text[kind]) {
            target.textContent = text[kind];
        }
    });
}
export function renderSeasonButtons(active: string): void {
    document
        .querySelectorAll<HTMLButtonElement>(".season-btn")
        .forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.season === active);
        });
}
