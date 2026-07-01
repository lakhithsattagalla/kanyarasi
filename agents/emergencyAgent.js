const emergencyAgent = async ({ symptoms, location }) => {
  const emergencyContacts = [
    { label: 'Local Ambulance', phone: '102' },
    { label: 'Nearest Trauma Center', phone: '108' },
    { label: 'Community Health Worker', phone: '112' },
  ];

  const hasEmergency = /chest pain|difficulty breathing|unconscious|heavy bleeding|severe injury/i.test(symptoms);

  return {
    notice: hasEmergency
      ? 'This appears to be an emergency symptom set. Please contact local emergency services immediately and visit the nearest trauma center if available.'
      : 'No immediate emergency detected, but please keep monitoring symptoms and seek medical help if conditions worsen.',
    emergencyContacts,
    emergencyDetected: hasEmergency,
    nearestAmbulance: { name: 'Local Ambulance Service', phone: '102' },
  };
};

module.exports = emergencyAgent;
