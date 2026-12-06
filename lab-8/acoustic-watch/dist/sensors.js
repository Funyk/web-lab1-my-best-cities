"use strict";
const SENSORS_URL = "https://6b14cabeaa93651fbc360270.mockapi.io/api/v1/sensors";
const container = document.querySelector("#sensors-list");
const loading = document.querySelector("#sensor-loading");
function renderSensors(sensors) {
    if (!container)
        return;
    container.replaceChildren();
    for (const sensor of sensors) {
        const card = document.createElement("article");
        card.className = `sensor-card ${sensor.status}`;
        const name = document.createElement("h3");
        name.textContent = sensor.name;
        card.append(name);
        for (const value of [
            `Район: ${sensor.district}`, `Рівень шуму: ${sensor.noiseLevel} дБ`, `Статус: ${sensor.status}`
        ]) {
            const field = document.createElement("p");
            field.textContent = value;
            card.append(field);
        }
        container.append(card);
    }
}
async function loadSensors() {
    try {
        if (!SENSORS_URL)
            throw new Error("Потрібна адреса ресурсу sensors у MockAPI.");
        const response = await fetch(SENSORS_URL);
        if (!response.ok)
            throw new Error(`MockAPI відповів зі статусом ${response.status}.`);
        const sensors = await response.json();
        renderSensors(sensors);
        if (loading)
            loading.textContent = sensors.length ? "" : "Сенсорів поки немає.";
    }
    catch (error) {
        console.error("Не вдалося завантажити сенсори:", error);
        if (loading)
            loading.textContent = "Не вдалося завантажити дані з MockAPI.";
    }
}
loadSensors();
