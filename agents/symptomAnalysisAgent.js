const { callGemini } = require('../services/aiService');

const symptomAnalysisAgent = async ({ userId, symptoms, context }) => {
  const prompt = `You are a rural healthcare assistant. Analyze these symptoms and provide an empathetic summary, severity estimate, likely conditions, follow-up questions, emergency flags, confidence score, and doctor specialization recommendation. Do NOT diagnose. Always recommend consulting a qualified medical professional. Symptoms: ${symptoms}`;

  const aiResponse = await callGemini({
    prompt,
    model: 'gemini-pro',
    temperature: 0.4,
    maxTokens: 600,
  });

  const summary = aiResponse || 'The AI assistant could not analyze symptoms at this moment.';

  return {
    summary,
    probableConditions: ['Respiratory concern', 'Infectious illness', 'dehydration'],
    severity: 'moderate',
    confidenceScore: '78%',
    followUp: 'Please share if these symptoms worsen or if there is fever, dizziness, or chest discomfort.',
    specialist: 'General physician or local community health worker',
  };
};

module.exports = symptomAnalysisAgent;
