const axios = require('axios');

const callGemini = async ({ prompt, model = 'gemini-pro', temperature = 0.5, maxTokens = 500 }) => {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Google Gemini API key not configured');
  }

  const url = 'https://generativelanguage.googleapis.com/v1beta2/models/' + model + ':generateMessage';
  const requestBody = {
    temperature,
    candidateCount: 1,
    maxOutputTokens: maxTokens,
    prompt: {
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
          ],
        },
      ],
    },
  };

  const response = await axios.post(url, requestBody, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
  });

  return response.data?.candidates?.[0]?.content?.[0]?.text || '';
};

module.exports = { callGemini };
