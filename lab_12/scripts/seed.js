import 'dotenv/config';
import mongoose from 'mongoose';
import connectDatabase from '../src/config/database.js';
import Sensor from '../src/models/sensor.model.js';
import { seedIfEmpty } from '../src/services/seed.js';
async function main() {
  await connectDatabase();
  await Sensor.init();
  await seedIfEmpty();
}
main().catch(err => {
  console.error('Seed failed:', err.name);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
