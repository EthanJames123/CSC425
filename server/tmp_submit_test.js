const axios = require('axios');

async function run() {
  try {
    const res = await axios.post('http://localhost:4000/ai/submitForFeedback', { id: 'node-test-1', content: "console.log('hello from node test')" }, { timeout: 5000 });
    console.log('STATUS:', res.status);
    console.log('DATA:', JSON.stringify(res.data, null, 2));
  } catch (err) {
    if (err.response) {
      console.error('ERR STATUS:', err.response.status);
      console.error('ERR DATA:', err.response.data);
    } else {
      console.error('ERR:', err.message);
    }
    process.exitCode = 1;
  }
}

run();
