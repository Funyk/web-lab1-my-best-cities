// MongoDB Playground: порівняння одного запиту з підказкою й без неї.
use('acoustic_guard');
const docs = db.sensors.find({}).toArray();
const indexes = db.sensors.getIndexes().map(i => i.name);
const filter = { location: 'Львів' };
const auto = db.sensors.find(filter).explain('executionStats');
const hinted = db.sensors.find(filter).hint({ location: 1 }).explain('executionStats');
function summary(plan) {
  const stats = plan.executionStats;
  const text = JSON.stringify(plan.queryPlanner.winningPlan);
  return {
    stage: text.includes('IXSCAN') ? 'IXSCAN' : text.includes('COLLSCAN') ? 'COLLSCAN' : 'other',
    nReturned: stats.nReturned,
    totalDocsExamined: stats.totalDocsExamined,
    totalKeysExamined: stats.totalKeysExamined
  };
}
({ count: docs.length, indexes, auto: summary(auto), hinted: summary(hinted) });
