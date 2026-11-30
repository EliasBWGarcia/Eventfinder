// Indgangspunkt for Firebase Cloud Functions.
const { onRequest } = require('firebase-functions/https');
const { testEvents } = require('./services/testEvents');
const { normalizeEvents } = require('./utils/normalizeEvents');

// GET /getEvents → { events: [...] } i det fælles eventformat.
// Indtil videre kun testdata. De rigtige kilder kobles på senere.
exports.getEvents = onRequest({ cors: true }, (req, res) => {
  const events = normalizeEvents(testEvents, 'test');
  res.status(200).json({ events });
});
