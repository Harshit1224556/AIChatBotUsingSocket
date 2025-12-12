(async () => {
  try {
    const gen = require('./backend/src/services/ai.services.js');
    const res = await gen('test');
    console.log('OK', typeof res, res && Object.keys(res));
  } catch (e) {
    console.error('ERR', e && e.message);
    process.exit(1);
  }
})();
