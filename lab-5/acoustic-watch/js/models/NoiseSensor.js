import { NoiseMeasurement } from "./NoiseMeasurement.js";

const NOISE_LIMITS = Object.freeze({ normalMax: 55, warningMax: 70 });

export class NoiseSensor {
  constructor(id, district, location, noiseLevel) {
    this.id = id;
    this.district = district;
    this.location = location;
    this.measurements = [];
    this.updateNoiseLevel(noiseLevel);
  }

  static isValidNoiseLevel(value) {
    return Number.isFinite(value) && value >= 0 && value <= 200;
  }

  getStatus() {
    if (this.noiseLevel > NOISE_LIMITS.warningMax) return "critical";
    if (this.noiseLevel > NOISE_LIMITS.normalMax) return "warning";
    return "normal";
  }

  updateNoiseLevel(value) {
    this.addMeasurement(new NoiseMeasurement(value));
  }

  addMeasurement(measurement) {
    if (!(measurement instanceof NoiseMeasurement) || !NoiseSensor.isValidNoiseLevel(measurement.value)) {
      throw new RangeError("Рівень шуму має бути числом від 0 до 200 дБ.");
    }
    this.measurements.push(measurement);
    this.noiseLevel = measurement.value;
  }
}

export class MobileNoiseSensor extends NoiseSensor {
  constructor(id, district, location, noiseLevel, batteryLevel) {
    super(id, district, location, noiseLevel);
    this.batteryLevel = batteryLevel;
  }

  needsCharging() {
    return this.batteryLevel < 20;
  }
}
