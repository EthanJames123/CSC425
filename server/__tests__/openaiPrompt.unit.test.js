const { buildChallengePrompt, buildFeedbackPrompt, callOpenAI } = require('../services/openaiPrompt');

describe('OpenAI Prompt Templates', () => {
  test('buildChallengePrompt includes difficulty, topic and seed', () => {
    const prompt = buildChallengePrompt({ difficulty: 'hard', topic: 'dynamic programming', seed: 'S123' });
    expect(prompt).toContain('hard');
    expect(prompt).toContain('dynamic programming');
    expect(prompt).toContain('Seed:S123');
  });

  test('buildFeedbackPrompt includes submission content and instructions', () => {
    const submission = { content: 'function sum(a,b){return a+b}' };
    const prompt = buildFeedbackPrompt(submission);
    expect(prompt).toContain('Provide constructive feedback');
    expect(prompt).toContain(submission.content);
  });

  test('callOpenAI returns mock response when OPENAI_API_KEY is missing', async () => {
    // Ensure environment variable is not set for this test
    const original = process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_API_KEY;
    const res = await callOpenAI('test prompt for mocking');
    expect(res).toMatch(/^MOCK_RESPONSE for prompt:/);
    if (original) process.env.OPENAI_API_KEY = original;
  });
});
