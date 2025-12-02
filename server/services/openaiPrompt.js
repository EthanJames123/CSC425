const axios = require('axios');

function buildChallengePrompt(options = {}) {
  const difficulty = options.difficulty || 'easy';
  const topic = options.topic || 'algorithms';
  const seed = options.seed || '';
  return `Create a ${difficulty} practice challenge about ${topic}. Provide: 1) A short description, 2) Input/output specification, 3) A sample input and sample output. Keep it concise. Seed:${seed}`;
}

function buildFeedbackPrompt(submission = {}) {
  const content = submission.content || '';
  const instructions = 'Provide constructive feedback, point out errors, suggest improvements, and give a sample corrected version if applicable.';
  return `${instructions}\n\nSubmission:\n${content}`;
}

async function callOpenAI(prompt) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    // Return deterministic mock when key is missing so snapshots/tests are stable
    return `MOCK_RESPONSE for prompt: ${prompt.slice(0, 120)}`;
  }

  // Use Chat Completions API
  const url = 'https://api.openai.com/v1/chat/completions';
  const payload = {
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 600
  };
  const res = await axios.post(url, payload, {
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }
  });
  if (res.data && res.data.choices && res.data.choices[0]) {
    return res.data.choices[0].message.content;
  }
  throw new Error('Invalid response from OpenAI');
}

module.exports = { buildChallengePrompt, buildFeedbackPrompt, callOpenAI };
