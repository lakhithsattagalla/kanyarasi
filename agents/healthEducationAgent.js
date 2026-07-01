const healthEducationAgent = async ({ symptoms }) => {
  const education = {
    summary: 'This health education module offers guidance on prevention, diet, exercise, and when to consult healthcare workers. It is designed for rural users seeking simple and practical support.',
    prevention: 'Drink safe water, maintain hygiene, rest when unwell, and seek local clinic support early.',
    diet: 'Include seasonal vegetables, legumes, whole grains, and clean drinking water to support recovery and prevention.',
    exercise: 'Daily walking, stretching, and light farming activity help strengthen the body and improve circulation.',
    vaccination: 'Stay up to date with routine vaccines such as polio, tetanus, measles, and COVID-19 boosters as available locally.',
  };

  return education;
};

module.exports = healthEducationAgent;
