import type { Season } from "./types";
import { calculateFuel } from "./calc/fuel";
import { NORMS } from "./calc/norms";
import {
    loadSeason,
    saveSeason,
    loadInputs,
    saveInputs,
} from "./storage/storage";
import { getInput, getButton, readNumber } from "./ui/dom";
import { renderResult, renderHints, renderSeasonButtons } from "./ui/render";

const cityInput = getInput("cityKm");
const highwayInput = getInput("highwayKm");
const fridgeInput = getInput("fridgeHours");
const extraInput = getInput("extraHours");
const resetBtn = getButton("resetBtn");
const saveBtn = getButton("saveToStorageBtn");

let currentSeason: Season = loadSeason();

function updateAllCalculations(): void {
    const result = calculateFuel(
        {
            cityKm: readNumber(cityInput),
            highwayKm: readNumber(highwayInput),
            fridgeHours: readNumber(fridgeInput),
            extraHours: readNumber(extraInput),
        },
        NORMS[currentSeason],
    );
    renderResult(result);
}

function applySeason(season: Season): void {
    currentSeason = season;
    saveSeason(season);
    renderSeasonButtons(season);
    renderHints(NORMS[season]);

    const fridgeGroup = document.getElementById("fridgeGroup");
    if (fridgeGroup) {
        fridgeGroup.style.display = season === "winter" ? "none" : "";
    }

    updateAllCalculations();
}

function resetAllFields(): void {
    cityInput.value = "0";
    highwayInput.value = "0";
    fridgeInput.value = "0";
    extraInput.value = "0";
    updateAllCalculations();
    cityInput.focus();
}

function sanitizeOnBlur(): void {
    [cityInput, highwayInput, fridgeInput, extraInput].forEach((input) => {
        if (input.value === "" || parseFloat(input.value) < 0)
            input.value = "0";
    });
    updateAllCalculations();
}

function cleanInvalid(e: Event): void {
    const target = e.target as HTMLInputElement;
    const raw = target.value;
    if (raw === "-") return;
    if (Number.isNaN(parseFloat(raw)) && raw !== "") {
        target.value = "0";
        updateAllCalculations();
    }
}

[cityInput, highwayInput, fridgeInput, extraInput].forEach((input) => {
    input.addEventListener("input", updateAllCalculations);
    input.addEventListener("input", cleanInvalid);
    input.addEventListener("blur", sanitizeOnBlur);
});

document.querySelectorAll<HTMLButtonElement>(".season-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        applySeason(btn.dataset.season as Season);
    });
});

resetBtn.addEventListener("click", resetAllFields);
saveBtn.addEventListener("click", () => {
    saveInputs({
        city: cityInput.value,
        highway: highwayInput.value,
        fridge: fridgeInput.value,
    });
    showNotification("Данные сохранены!", "success");
});

const stored = loadInputs();
if (stored) {
    cityInput.value = stored.city;
    highwayInput.value = stored.highway;
    fridgeInput.value = stored.fridge;
    showNotification("Загружены сохранённые данные", "info");
}

applySeason(currentSeason);

function showNotification(
    message: string,
    type: "info" | "success" | "error" = "info",
): void {
    let container = document.querySelector<HTMLElement>(".toast-notification");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-notification";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}
