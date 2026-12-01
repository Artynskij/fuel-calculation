import { calculateFuel } from "./calc/fuel";
import { NORMS, DEFAULT_SEASON } from "./calc/norms";

document.addEventListener("DOMContentLoaded", () => {
    calcFuel();
    workWithLocalStorage();
});

function calcFuel(): void {
    const cityInput = document.getElementById("cityKm") as HTMLInputElement;
    const highwayInput = document.getElementById(
        "highwayKm",
    ) as HTMLInputElement;
    const fridgeInput = document.getElementById(
        "fridgeHours",
    ) as HTMLInputElement;

    const cityFuelSpan = document.getElementById("cityFuel") as HTMLElement;
    const highwayFuelSpan = document.getElementById(
        "highwayFuel",
    ) as HTMLElement;
    const fridgeFuelSpan = document.getElementById("fridgeFuel") as HTMLElement;
    const totalFuelSpan = document.getElementById("totalFuel") as HTMLElement;
    const totalKmSpan = document.getElementById("totalKm") as HTMLElement;

    function getNumberFromInput(inputElement: HTMLInputElement): number {
        const val = parseFloat(inputElement.value);
        if (Number.isNaN(val) || val < 0) return 0;
        return val;
    }

    function updateAllCalculations(): void {
        const cityKm = getNumberFromInput(cityInput);
        const highwayKm = getNumberFromInput(highwayInput);
        const fridgeHours = getNumberFromInput(fridgeInput);

        const result = calculateFuel(
            { cityKm, highwayKm, fridgeHours },
            NORMS[DEFAULT_SEASON],
        );

        cityFuelSpan.innerHTML =
            result.cityFuel.toFixed(2) +
            ' <span style="font-size:0.8rem;">л</span>';
        highwayFuelSpan.innerHTML =
            result.highwayFuel.toFixed(2) +
            ' <span style="font-size:0.8rem;">л</span>';
        fridgeFuelSpan.innerHTML =
            result.fridgeFuel.toFixed(2) +
            ' <span style="font-size:0.8rem;">л</span>';
        totalFuelSpan.innerHTML =
            result.totalFuel.toFixed(2) +
            ' <span style="font-size:0.8rem;">литров</span>';
        totalKmSpan.innerHTML =
            result.totalKm.toFixed(2) +
            ' <span style="font-size:0.8rem;">км</span>';
    }

    function resetAllFields(): void {
        cityInput.value = "0";
        highwayInput.value = "0";
        fridgeInput.value = "0";
        updateAllCalculations();
        cityInput.focus();
    }

    function sanitizeInputsOnBlur(): void {
        if (cityInput.value === "" || parseFloat(cityInput.value) < 0) {
            cityInput.value = "0";
        }
        if (highwayInput.value === "" || parseFloat(highwayInput.value) < 0) {
            highwayInput.value = "0";
        }
        if (fridgeInput.value === "" || parseFloat(fridgeInput.value) < 0) {
            fridgeInput.value = "0";
        }
        updateAllCalculations();
    }

    cityInput.addEventListener("input", updateAllCalculations);
    highwayInput.addEventListener("input", updateAllCalculations);
    fridgeInput.addEventListener("input", updateAllCalculations);

    cityInput.addEventListener("blur", sanitizeInputsOnBlur);
    highwayInput.addEventListener("blur", sanitizeInputsOnBlur);
    fridgeInput.addEventListener("blur", sanitizeInputsOnBlur);

    const resetButton = document.getElementById(
        "resetBtn",
    ) as HTMLButtonElement;
    resetButton.addEventListener("click", resetAllFields);

    // Очистка «мусора» на лету (буквы, спецсимволы), минус разрешаем временно
    function attachInvalidCleanup(input: HTMLInputElement): void {
        input.addEventListener("input", (e) => {
            const target = e.target as HTMLInputElement;
            const raw = target.value;
            if (raw === "-") return;
            const num = parseFloat(raw);
            if (Number.isNaN(num) && raw !== "") {
                target.value = "0";
                updateAllCalculations();
            }
        });
    }

    attachInvalidCleanup(cityInput);
    attachInvalidCleanup(highwayInput);
    attachInvalidCleanup(fridgeInput);

    updateAllCalculations();
}

function workWithLocalStorage(): void {
    const cityInput = document.getElementById("cityKm") as HTMLInputElement;
    const highwayInput = document.getElementById(
        "highwayKm",
    ) as HTMLInputElement;
    const fridgeInput = document.getElementById(
        "fridgeHours",
    ) as HTMLInputElement;

    const STORAGE_KEY = "fuel_calculator_data";

    function saveToLocalStorage(): void {
        const dataToSave = {
            city: cityInput.value,
            highway: highwayInput.value,
            fridge: fridgeInput.value,
            timestamp: new Date().toISOString(),
        };

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
            console.log("✅ Данные сохранены:", dataToSave);
            showNotification("Данные сохранены!", "success");
        } catch (e) {
            console.error("Ошибка сохранения:", e);
            showNotification("Ошибка сохранения", "error");
        }
    }

    function loadFromLocalStorage(): boolean {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (!savedData) {
            console.log("ℹ️ Нет сохранённых данных");
            return false;
        }

        try {
            const data = JSON.parse(savedData) as {
                city?: string;
                highway?: string;
                fridge?: string;
            };

            if (data.city !== undefined && data.city !== "") {
                cityInput.value = data.city;
            }
            if (data.highway !== undefined && data.highway !== "") {
                highwayInput.value = data.highway;
            }
            if (data.fridge !== undefined && data.fridge !== "") {
                fridgeInput.value = data.fridge;
            }

            console.log("📀 Данные загружены из localStorage:", data);

            cityInput.dispatchEvent(new Event("input"));
            highwayInput.dispatchEvent(new Event("input"));
            fridgeInput.dispatchEvent(new Event("input"));

            showNotification("Загружены сохранённые данные", "info");
            return true;
        } catch (e) {
            console.error("Ошибка разбора данных из localStorage:", e);
            return false;
        }
    }

    function showNotification(
        message: string,
        type: "info" | "success" | "error" = "info",
    ): void {
        let toastContainer = document.querySelector(
            ".toast-notification",
        ) as HTMLElement | null;
        if (!toastContainer) {
            toastContainer = document.createElement("div");
            toastContainer.className = "toast-notification";
            toastContainer.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
      `;
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement("div");
        toast.style.cssText = `
      background: ${type === "success" ? "#1a2a3a" : type === "error" ? "#c0392b" : "#2c6e9e"};
      color: white;
      padding: 10px 18px;
      border-radius: 30px;
      font-size: 0.85rem;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease;
      backdrop-filter: blur(4px);
    `;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transition = "opacity 0.3s";
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    if (!document.querySelector("#toast-styles")) {
        const style = document.createElement("style");
        style.id = "toast-styles";
        style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to   { transform: translateX(0);    opacity: 1; }
      }
    `;
        document.head.appendChild(style);
    }

    const saveBtn = document.getElementById(
        "saveToStorageBtn",
    ) as HTMLButtonElement;
    saveBtn.addEventListener("click", saveToLocalStorage);

    loadFromLocalStorage();
}
