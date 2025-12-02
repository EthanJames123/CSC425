const axios = require('axios');

(async () => {
  try {
    const r1 = await axios.post('http://127.0.0.1:4000/ai/generateChallenge', { difficulty: 'easy' });
    console.log('--- GENERATE CHALLENGE RESPONSE ---');
    console.log(JSON.stringify(r1.data, null, 2));
  } catch (e) {
    console.error('GENERATE ERROR', e.toString());
    if (e.response && e.response.data) console.error('Response data:', e.response.data);
    if (e.stack) console.error(e.stack);
  }

  try {
    const r2 = await axios.post('http://127.0.0.1:4000/ai/submitForFeedback', { content: 'console.log("hello world")' });
    console.log('--- SUBMIT FOR FEEDBACK RESPONSE ---');
    console.log(JSON.stringify(r2.data, null, 2));
  } catch (e) {
    console.error('FEEDBACK ERROR', e.toString());
    if (e.response && e.response.data) console.error('Response data:', e.response.data);
    if (e.stack) console.error(e.stack);
  }
})();
