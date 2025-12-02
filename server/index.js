require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Sentry = require('@sentry/node');
const aiRoutes = require('./routes/ai');

const app = express();
const PORT = process.env.PORT || 4000;

if (process.env.SENTRY_DSN) {
  Sentry.init({ dsn: process.env.SENTRY_DSN });
  app.use(Sentry.Handlers.requestHandler());
}

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.use('/ai', aiRoutes);

if (process.env.SENTRY_DSN) {
  app.use(Sentry.Handlers.errorHandler());
}

app.listen(PORT, () => {
  console.log(`AI server listening on port ${PORT}`);
});
