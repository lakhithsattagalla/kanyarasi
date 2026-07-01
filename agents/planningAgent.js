const symptomAnalysisAgent = require('./symptomAnalysisAgent');
const hospitalFinderAgent = require('./hospitalFinderAgent');
const governmentSchemeAgent = require('./governmentSchemeAgent');
const healthEducationAgent = require('./healthEducationAgent');
const emergencyAgent = require('./emergencyAgent');

const planningAgent = async ({ userId, symptoms, location, context }) => {
  const actions = [];
  const normalizedSymptoms = symptoms.toLowerCase();

  actions.push({ type: 'symptomAnalysis' });
  actions.push({ type: 'hospitalFinder' });
  actions.push({ type: 'governmentScheme' });
  actions.push({ type: 'healthEducation' });

  if (normalizedSymptoms.includes('chest pain') || normalizedSymptoms.includes('shortness of breath') || normalizedSymptoms.includes('unconscious') || normalizedSymptoms.includes('bleeding')) {
    actions.unshift({ type: 'emergency' });
  }

  const output = {
    symptomAnalysis: null,
    hospitalFinder: null,
    governmentScheme: null,
    healthEducation: null,
    emergency: null,
  };

  for (const action of actions) {
    switch (action.type) {
      case 'symptomAnalysis':
        output.symptomAnalysis = await symptomAnalysisAgent({ userId, symptoms, context });
        break;
      case 'hospitalFinder':
        output.hospitalFinder = await hospitalFinderAgent({ location, symptoms });
        break;
      case 'governmentScheme':
        output.governmentScheme = await governmentSchemeAgent({ location, symptoms });
        break;
      case 'healthEducation':
        output.healthEducation = await healthEducationAgent({ symptoms, context });
        break;
      case 'emergency':
        output.emergency = await emergencyAgent({ symptoms, location });
        break;
      default:
        break;
    }
  }

  const summary = [];
  if (output.emergency) summary.push(output.emergency.notice);
  if (output.symptomAnalysis) summary.push(output.symptomAnalysis.summary);
  if (output.governmentScheme) summary.push(output.governmentScheme.summary);
  if (output.healthEducation) summary.push(output.healthEducation.summary);

  return {
    agents: output,
    response: {
      summary: summary.join('\n\n'),
      symptomReport: output.symptomAnalysis,
      hospitals: output.hospitalFinder,
      schemes: output.governmentScheme,
      education: output.healthEducation,
      emergency: output.emergency,
    },
  };
};

module.exports = planningAgent;
