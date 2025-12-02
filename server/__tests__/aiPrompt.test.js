const { buildChallengePrompt, buildFeedbackPrompt } = require('../services/openaiPrompt');

test('challenge prompt snapshot', () => {
  const p = buildChallengePrompt({ difficulty: 'medium', topic: 'graphs', seed: 's1' });
  expect(p).toMatchSnapshot();
});

test('feedback prompt snapshot', () => {
  const sample = { content: 'function sum(a,b){return a+b}' };
  const p = buildFeedbackPrompt(sample);
  expect(p).toMatchSnapshot();
});
