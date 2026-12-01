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
    document.querySelectorAll<HTMLElement>("[data-hint]").forEach((el) => {
        const kind = el.dataset.hint;
        if (kind === "city")
            el.innerHTML = `<i>ℹ️</i> Расход в городе: ${norms.city} л / 100 км`;
        if (kind === "highway")
            el.innerHTML = `<i>ℹ️</i> Расход на трассе: ${norms.highway} л / 100 км`;
        if (kind === "fridge")
            el.innerHTML = `<i>ℹ️</i> Потребление холодильника: ${norms.fridge} л / час`;
        if (kind === "extra")
            el.innerHTML = `<i>ℹ️</i> Расход: ${norms.extra} л / час`;
    });
}

export function renderSeasonButtons(active: string): void {
    document
        .querySelectorAll<HTMLButtonElement>(".season-btn")
        .forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.season === active);
        });
}
