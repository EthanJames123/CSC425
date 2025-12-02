const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { buildChallengePrompt, buildFeedbackPrompt, callOpenAI } = require('../services/openaiPrompt');
const { PrismaClient } = require('@prisma/client');

let prisma = null;
try {
  prisma = new PrismaClient();
} catch (e) {
  console.warn('Prisma client not available:', e && e.message);
  prisma = null;
}

const LOG_PATH = path.join(__dirname, '..', 'logs', 'ai_logs.json');
fs.mkdirSync(path.join(__dirname, '..', 'logs'), { recursive: true });

function persistLog(type, prompt, response) {
  const entry = { id: Date.now(), type, prompt, response, createdAt: new Date().toISOString() };
  if (prisma && prisma.aIActionLog) {
    // try saving to Prisma table; non-blocking
    prisma.aIActionLog.create({ data: { type, prompt, response } }).catch((e) => { console.warn('Prisma log failed', e && e.message); });
  }
  try {
    const existing = fs.existsSync(LOG_PATH) ? JSON.parse(fs.readFileSync(LOG_PATH)) : [];
    existing.push(entry);
    fs.writeFileSync(LOG_PATH, JSON.stringify(existing, null, 2));
  } catch (e) {
    // ignore
  }
}

async function saveFeedbackRecord(submissionId, prompt, response, filename) {
  // Try Prisma first
  if (prisma && prisma.aIFeedback) {
    try {
      const rec = await prisma.aIFeedback.create({ data: { submissionId: submissionId || null, prompt, response, filename: filename || null } });
      return { provider: 'prisma', record: rec };
    } catch (e) {
      console.warn('Prisma save failed:', e && e.message);
    }
  }

  // Fallback to local JSON file
  try {
    const feedbackPath = path.join(__dirname, '..', 'data', 'ai_feedbacks.json');
    fs.mkdirSync(path.join(__dirname, '..', 'data'), { recursive: true });
    const arr = fs.existsSync(feedbackPath) ? JSON.parse(fs.readFileSync(feedbackPath)) : [];
    const entry = { id: Date.now(), submissionId: submissionId || null, filename: filename || null, prompt, response, createdAt: new Date().toISOString() };
    arr.push(entry);
    fs.writeFileSync(feedbackPath, JSON.stringify(arr, null, 2));
    return { provider: 'file', path: feedbackPath, record: entry };
  } catch (e) {
    console.warn('Failed to persist feedback to file:', e && e.message);
    return { provider: 'none' };
  }
}

router.post('/generateChallenge', async (req, res) => {
  const options = req.body || {};
  const prompt = buildChallengePrompt(options);
  try {
    const aiResponse = await callOpenAI(prompt);
    persistLog('generateChallenge', prompt, aiResponse);
    res.json({ prompt, result: aiResponse });
  } catch (err) {
    res.status(500).json({ error: 'AI service error', details: String(err) });
  }
});

// Test route to generate an error (useful to verify Sentry integration when SENTRY_DSN is set)
router.get('/testSentry', (req, res) => {
  // This will be handled by Sentry.Handlers.errorHandler if SENTRY_DSN is configured in index.js
  throw new Error('Intentional test error for Sentry verification');
});

router.post('/submitForFeedback', async (req, res) => {
  const submission = req.body;
  if (!submission || !submission.content) return res.status(400).json({ error: 'Missing submission content' });
  const prompt = buildFeedbackPrompt(submission);
  try {
    const aiResponse = await callOpenAI(prompt);
    // persist feedback record (Prisma preferred, fallback to file)
    const saveResult = await saveFeedbackRecord(submission.id, prompt, aiResponse, submission.filename).catch(() => ({ provider: 'none' }));
    persistLog('submitForFeedback', prompt, aiResponse);
    res.json({ prompt, feedback: aiResponse, saved: saveResult });
  } catch (err) {
    res.status(500).json({ error: 'AI feedback error', details: String(err) });
  }
});

module.exports = router;
