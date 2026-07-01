const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Hospital = require('./models/Hospital');
const GovernmentScheme = require('./models/GovernmentScheme');

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

  await Hospital.deleteMany({});
  await GovernmentScheme.deleteMany({});

  await Hospital.insertMany([
    {
      name: 'Rural Community Health Centre',
      address: 'Main Road, Village Center',
      location: { lat: 12.9716, lng: 77.5946 },
      rating: 4.7,
      phone: '080-12345678',
      openingHours: 'Open now',
      type: 'government',
    },
    {
      name: 'Green Valley Medical Hospital',
      address: 'Highway 12, North Block',
      location: { lat: 12.9801, lng: 77.6036 },
      rating: 4.5,
      phone: '080-87654321',
      openingHours: '24 hours',
      type: 'private',
    },
  ]);

  await GovernmentScheme.insertMany([
    {
      title: 'Ayushman Bharat',
      category: 'Insurance',
      eligibility: 'Low-income rural households',
      benefits: 'Cashless treatment and hospitalization coverage',
      documents: 'Aadhaar, ration card, income proof',
      applicationProcess: 'Register through the official portal or local health center',
    },
    {
      title: 'National Rural Health Mission',
      category: 'Primary Care',
      eligibility: 'Resident of rural districts',
      benefits: 'Free maternal care, immunization, and community health services',
      documents: 'Residence proof and family details',
      applicationProcess: 'Visit the nearest public health center',
    },
  ]);

  console.log('Seed data inserted');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
