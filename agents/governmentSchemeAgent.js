const governmentSchemeAgent = async ({ location, symptoms }) => {
  const schemes = [
    {
      title: 'Ayushman Bharat Health Protection Scheme',
      category: 'Insurance',
      eligibility: 'Rural families with eligible income criteria',
      benefits: 'Cashless treatment, hospitalization support, secondary care.',
      documents: 'Aadhaar, ration card, income certificate, beneficiary ID.',
      applicationProcess: 'Visit local health center or apply through the official portal.',
    },
    {
      title: 'National Rural Health Mission (NRHM) Support',
      category: 'Primary Care',
      eligibility: 'Residents in rural districts and underserved communities',
      benefits: 'Free health camps, maternal support, child immunization.',
      documents: 'Local residence proof, family details.',
      applicationProcess: 'Contact community health worker or nearest rural health clinic.',
    },
  ];

  return {
    summary: `Suggested ${schemes.length} government health programs tailored for rural healthcare access.`,
    schemes,
  };
};

module.exports = governmentSchemeAgent;
