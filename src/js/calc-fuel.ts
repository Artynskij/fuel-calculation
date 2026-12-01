// calcFuel();
// workWithLocalStorage();

// function calcFuel() {
//     // Получаем элементы DOM
//     const cityInput = document.getElementById("cityKm");
//     const highwayInput = document.getElementById("highwayKm");
//     const fridgeInput = document.getElementById("fridgeHours");

//     // Элементы вывода расчётов
//     const cityFuelSpan = document.getElementById("cityFuel");
//     const highwayFuelSpan = document.getElementById("highwayFuel");
//     const fridgeFuelSpan = document.getElementById("fridgeFuel");
//     const totalFuelSpan = document.getElementById("totalFuel");
//     const totalKmSpan = document.getElementById("totalKm");

//     // Константы расхода топлива
//     const CITY_CONSUMPTION_L_PER_100KM = 13.2; // 11 л на 100 км в городе
//     const HIGHWAY_CONSUMPTION_L_PER_100KM = 11.3; // 7.5 л на 100 км на трассе
//     const FRIDGE_CONSUMPTION_L_PER_HOUR = 1.2; // 0.6 литра в час (холодильник)

//     // Функция для безопасного получения числа из инпута (неотрицательное)
//     function getNumberFromInput(inputElement) {
//         let val = parseFloat(inputElement.value);
//         if (isNaN(val) || val < 0) return 0;
//         return val;
//     }

//     // Функция расчёта топлива на основе км и нормы (л/100км)
//     function calculateFuelForDistance(km, litersPer100km) {
//         if (km <= 0) return 0;
//         return (km / 100) * litersPer100km;
//     }

//     // Главная функция обновления — вызывается при любом изменении в любом инпуте
//     function updateAllCalculations() {
//         // 1) Получаем значения
//         let cityKm = getNumberFromInput(cityInput);
//         let highwayKm = getNumberFromInput(highwayInput);
//         let fridgeHours = getNumberFromInput(fridgeInput);

//         // 2) Расчёт топлива
//         let cityFuel = calculateFuelForDistance(
//             cityKm,
//             CITY_CONSUMPTION_L_PER_100KM,
//         );
//         let highwayFuel = calculateFuelForDistance(
//             highwayKm,
//             HIGHWAY_CONSUMPTION_L_PER_100KM,
//         );
//         let fridgeFuel = fridgeHours * FRIDGE_CONSUMPTION_L_PER_HOUR;

//         // 3) Итоговый расход
//         let totalFuel = cityFuel + highwayFuel + fridgeFuel;
//         let totalKm = cityKm + highwayKm;

//         // 4) Обновление интерфейса с двумя знаками после запятой (аккуратно)
//         cityFuelSpan.innerHTML =
//             cityFuel.toFixed(2) + ' <span style="font-size:0.8rem;">л</span>';
//         highwayFuelSpan.innerHTML =
//             highwayFuel.toFixed(2) +
//             ' <span style="font-size:0.8rem;">л</span>';
//         fridgeFuelSpan.innerHTML =
//             fridgeFuel.toFixed(2) + ' <span style="font-size:0.8rem;">л</span>';
//         totalFuelSpan.innerHTML =
//             totalFuel.toFixed(2) +
//             ' <span style="font-size:0.8rem;">литров</span>';
//         totalKmSpan.innerHTML =
//             totalKm.toFixed(2) + ' <span style="font-size:0.8rem;">км</span>';
//     }

//     // Функция сброса всех полей в 0 (обнуляем инпуты и пересчитываем)
//     function resetAllFields() {
//         cityInput.value = "0";
//         highwayInput.value = "0";
//         fridgeInput.value = "0";
//         // Принудительно вызываем обновление расчётов
//         updateAllCalculations();
//         // Маленький визуальный эффект: фокус на первый инпут (необязательно, но приятно)
//         cityInput.focus();
//     }

//     // Добавляем обработчики событий на все инпуты — "мгновенное" обновление
//     // Используем 'input', чтобы реагировать на каждое изменение (ввод с клавиатуры, стрелки, вставку)
//     cityInput.addEventListener("input", updateAllCalculations);
//     highwayInput.addEventListener("input", updateAllCalculations);
//     fridgeInput.addEventListener("input", updateAllCalculations);

//     // Также корректируем поведение при потере фокуса (на случай, если пользователь ввёл отрицательное или пустое)
//     // Наши геттеры уже обрабатывают NaN -> 0, но при желании можно "причесать" значения для отображения без минусов.
//     function sanitizeInputsOnBlur() {
//         // Проверяем город
//         if (cityInput.value === "" || parseFloat(cityInput.value) < 0) {
//             cityInput.value = 0;
//         }
//         if (highwayInput.value === "" || parseFloat(highwayInput.value) < 0) {
//             highwayInput.value = 0;
//         }
//         if (fridgeInput.value === "" || parseFloat(fridgeInput.value) < 0) {
//             fridgeInput.value = 0;
//         }
//         updateAllCalculations();
//     }

//     cityInput.addEventListener("blur", sanitizeInputsOnBlur);
//     highwayInput.addEventListener("blur", sanitizeInputsOnBlur);
//     fridgeInput.addEventListener("blur", sanitizeInputsOnBlur);

//     // Кнопка сброса
//     const resetButton = document.getElementById("resetBtn");
//     resetButton.addEventListener("click", resetAllFields);

//     // Дополнительно: если пользователь вводит буквы или специальные символы, то parseFloat вернёт NaN,
//     // мы обрабатываем это в getNumberFromInput, возвращая 0. Но для удобства очистим инпут при некорректном значении?
//     // Это необязательно, однако создадим обработчик, чтобы на blur убирать мусор.
//     function clearInvalidOnInput(e) {
//         let val = e.target.value;
//         if (val === "-") return; // разрешим временно минус, но потом на blur обнулится
//         let num = parseFloat(val);
//         if (isNaN(num) && val !== "") {
//             // Если введена строка, которая не число — обнуляем поле, но только чтобы не портить отображение
//             e.target.value = 0;
//             updateAllCalculations();
//         }
//     }
//     cityInput.addEventListener("input", function (e) {
//         let raw = e.target.value;
//         if (raw === "-") return;
//         let num = parseFloat(raw);
//         if (isNaN(num) && raw !== "") {
//             e.target.value = 0;
//             updateAllCalculations();
//         }
//     });
//     highwayInput.addEventListener("input", function (e) {
//         let raw = e.target.value;
//         if (raw === "-") return;
//         let num = parseFloat(raw);
//         if (isNaN(num) && raw !== "") {
//             e.target.value = 0;
//             updateAllCalculations();
//         }
//     });
//     fridgeInput.addEventListener("input", function (e) {
//         let raw = e.target.value;
//         if (raw === "-") return;
//         let num = parseFloat(raw);
//         if (isNaN(num) && raw !== "") {
//             e.target.value = 0;
//             updateAllCalculations();
//         }
//     });

//     // Первичный вызов для синхронизации при загрузке (значения по умолчанию = 0, но убедимся)
//     updateAllCalculations();

//     // Дополнение: для большего удобства — запрет ввода минуса как первого символа длительного,
//     // но т.к. поле number это ограничивает частично, просто подстрахуемся (браузеры сами не дадут минус в number,
//     // однако если пользователь вручную впишет отрицательное число с клавиатуры, наше значение обнулится на blur
//     // а показывать отрицательные не корректно, поэтому дополнительная проверка)
//     // Всё уже хорошо работает.
// }
// function workWithLocalStorage() {
//     // ========== РАБОТА С LOCALSTORAGE ==========
//     // Получаем элементы инпутов (замените id на ваши, если они отличаются)
//     const cityInput = document.getElementById("cityKm"); // город (км)
//     const highwayInput = document.getElementById("highwayKm"); // трасса (км)
//     const fridgeInput = document.getElementById("fridgeHours"); // холодильник (часы)

//     // Ключ для хранения в localStorage
//     const STORAGE_KEY = "fuel_calculator_data";

//     // Функция сохранения данных в localStorage
//     function saveToLocalStorage() {
//         // Получаем текущие значения (как есть, даже если пустые или 0)
//         const dataToSave = {
//             city: cityInput.value,
//             highway: highwayInput.value,
//             fridge: fridgeInput.value,
//             timestamp: new Date().toISOString(), // опционально: метка времени
//         };

//         try {
//             localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
//             console.log("✅ Данные сохранены:", dataToSave);
//             // Показываем краткое уведомление (опционально)
//             showNotification("Данные сохранены!", "success");
//         } catch (e) {
//             console.error("Ошибка сохранения:", e);
//             showNotification("Ошибка сохранения", "error");
//         }
//     }

//     // Функция загрузки данных из localStorage и заполнения инпутов
//     function loadFromLocalStorage() {
//         const savedData = localStorage.getItem(STORAGE_KEY);

//         if (!savedData) {
//             console.log("ℹ️ Нет сохранённых данных");
//             return false;
//         }

//         try {
//             const data = JSON.parse(savedData);

//             // Заполняем инпуты, если значения существуют и не пустые
//             if (data.city !== undefined && data.city !== "") {
//                 cityInput.value = data.city;
//             }
//             if (data.highway !== undefined && data.highway !== "") {
//                 highwayInput.value = data.highway;
//             }
//             if (data.fridge !== undefined && data.fridge !== "") {
//                 fridgeInput.value = data.fridge;
//             }

//             console.log("📀 Данные загружены из localStorage:", data);

//             // 🔥 ВАЖНО: после загрузки данных вызываем функцию пересчёта топлива
//             // (название вашей функции может отличаться, например updateAllCalculations)
//             if (typeof updateAllCalculations === "function") {
//                 updateAllCalculations();
//             } else if (typeof calculateFuel === "function") {
//                 calculateFuel();
//             } else {
//                 // Если не нашли функцию, пробуем вызвать событие input на каждом поле
//                 cityInput.dispatchEvent(new Event("input"));
//                 highwayInput.dispatchEvent(new Event("input"));
//                 fridgeInput.dispatchEvent(new Event("input"));
//             }

//             showNotification("Загружены сохранённые данные", "info");
//             return true;
//         } catch (e) {
//             console.error("Ошибка разбора данных из localStorage:", e);
//             return false;
//         }
//     }

//     // Функция для красивого уведомления (простой тост)
//     function showNotification(message, type = "info") {
//         // Проверяем, есть ли уже контейнер для уведомлений
//         let toastContainer = document.querySelector(".toast-notification");
//         if (!toastContainer) {
//             toastContainer = document.createElement("div");
//             toastContainer.className = "toast-notification";
//             toastContainer.style.cssText = `
//                 position: fixed;
//                 bottom: 20px;
//                 right: 20px;
//                 z-index: 9999;
//                 display: flex;
//                 flex-direction: column;
//                 gap: 10px;
//             `;
//             document.body.appendChild(toastContainer);
//         }

//         const toast = document.createElement("div");
//         toast.style.cssText = `
//             background: ${type === "success" ? "#1a2a3a" : type === "error" ? "#c0392b" : "#2c6e9e"};
//             color: white;
//             padding: 10px 18px;
//             border-radius: 30px;
//             font-size: 0.85rem;
//             font-weight: 500;
//             box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//             animation: slideIn 0.3s ease;
//             backdrop-filter: blur(4px);
//         `;
//         toast.textContent = message;

//         toastContainer.appendChild(toast);

//         setTimeout(() => {
//             toast.style.opacity = "0";
//             toast.style.transition = "opacity 0.3s";
//             setTimeout(() => toast.remove(), 300);
//         }, 2000);
//     }

//     // Добавляем стили для анимации уведомлений (если ещё нет)
//     if (!document.querySelector("#toast-styles")) {
//         const style = document.createElement("style");
//         style.id = "toast-styles";
//         style.textContent = `
//             @keyframes slideIn {
//                 from {
//                     transform: translateX(100%);
//                     opacity: 0;
//                 }
//                 to {
//                     transform: translateX(0);
//                     opacity: 1;
//                 }
//             }
//         `;
//         document.head.appendChild(style);
//     }

//     // ========== ПРИВЯЗКА К КНОПКЕ ==========
//     // Ждём полной загрузки DOM
//     document.addEventListener("DOMContentLoaded", function () {
//         // Находим кнопку сохранения (или создаём, если её нет)
//         let saveBtn = document.getElementById("saveToStorageBtn");

//         // Если кнопки с таким ID нет в HTML, создаём её программно
//         if (!saveBtn) {
//             console.log(
//                 "Кнопка saveToStorageBtn не найдена, создаём автоматически...",
//             );
//             saveBtn = document.createElement("button");
//             saveBtn.id = "saveToStorageBtn";
//             saveBtn.className = "btn-reset";
//             saveBtn.innerHTML = "💾 Сохранить данные";
//             saveBtn.style.background = "#1a2a3a";
//             saveBtn.style.color = "white";
//             saveBtn.style.border = "none";
//             saveBtn.style.cursor = "pointer";

//             // Пытаемся найти контейнер для кнопок (например .reset-area или .form-actions)
//             const resetArea = document.querySelector(".reset-area");
//             const formActions = document.querySelector(".form-actions");

//             if (resetArea) {
//                 resetArea.appendChild(saveBtn);
//             } else if (formActions) {
//                 formActions.appendChild(saveBtn);
//             } else {
//                 // Если не нашли подходящий контейнер, вставляем после results-panel
//                 const resultsPanel = document.querySelector(".results-panel");
//                 if (resultsPanel) {
//                     const wrapper = document.createElement("div");
//                     wrapper.style.marginTop = "10px";
//                     wrapper.style.display = "flex";
//                     wrapper.style.justifyContent = "flex-end";
//                     wrapper.appendChild(saveBtn);
//                     resultsPanel.insertAdjacentElement("afterend", wrapper);
//                 } else {
//                     document.querySelector(".card-body")?.appendChild(saveBtn);
//                 }
//             }
//         }

//         // Добавляем обработчик клика на кнопку сохранения
//         if (saveBtn) {
//             saveBtn.addEventListener("click", saveToLocalStorage);
//         }

//         // Загружаем сохранённые данные при старте
//         loadFromLocalStorage();
//     });
// }
