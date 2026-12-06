import { MobileNoiseSensor, NoiseSensor } from "./models/NoiseSensor.js";
import { MonitoringSystem } from "./services/MonitoringSystem.js";

const start = [
  ["NS-01", "Галицький", "пл. Ринок", 58],
  ["NS-02", "Франківський", "вул. Наукова", 74],
  ["NS-03", "Шевченківський", "просп. Чорновола", 83],
];
const system = new MonitoringSystem();
const sensors = start.map((data, index) =>
  index === 2 ? new MobileNoiseSensor(...data, 16) : new NoiseSensor(...data));
sensors.forEach(sensor => system.addSensor(sensor));

const [sensorA, sensorB] = sensors;
console.log("Спільний метод", sensorA.getStatus === sensorB.getStatus);
console.log("Власне поле noiseLevel", Object.hasOwn(sensorA, "noiseLevel"));
console.log("Власний метод getStatus", Object.hasOwn(sensorA, "getStatus"));
console.log("Пошук NS-02", system.findSensorById("NS-02"));
console.log("Галицький район", system.getSensorsByDistrict("Галицький"));
console.log("Критичні", system.getCriticalSensors());
console.log("Середній рівень", system.getAverageNoiseLevel());
console.log("Мобільний датчик потребує заряджання", sensors[2].needsCharging());

const list = document.querySelector("#sensors-list");
const average = document.querySelector("#mean-level");
const input = document.querySelector("#next-level");
const selector = document.querySelector("#sensor-id");
const feedback = document.querySelector("#record-status");

function renderSensorCard(sensor) {
  const card = document.createElement("article");
  const status = sensor.getStatus();
  card.className = `sensor-card ${status}`;
  const name = document.createElement("h3");
  name.textContent = sensor.id;
  card.append(name);
  for (const value of [
    `Район: ${sensor.district}`, `Адреса: ${sensor.location}`,
    `Рівень шуму: ${sensor.noiseLevel} дБ`, `Статус: ${status}`
  ]) {
    const line = document.createElement("p");
    line.textContent = value;
    card.append(line);
  }
  return card;
}

function render() {
  list.replaceChildren(...system.sensors.map(renderSensorCard));
  average.textContent = `Середній рівень: ${system.getAverageNoiseLevel().toFixed(2)} дБ`;
}

for (const sensor of system.sensors) {
  const option = document.createElement("option");
  option.textContent = sensor.id;
  selector.append(option);
}

document.querySelector("#record-measurement").addEventListener("submit", event => {
  event.preventDefault();
  const sensor = system.findSensorById(selector.value);
  try {
    sensor.updateNoiseLevel(input.valueAsNumber);
    render();
    feedback.textContent = `Показник ${sensor.id} оновлено.`;
  } catch (error) {
    feedback.textContent = error.message;
  }
});

render();
