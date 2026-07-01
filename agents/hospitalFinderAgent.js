const axios = require('axios');

const hospitalFinderAgent = async ({ location }) => {
  try {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
      throw new Error('Google Places API key missing');
    }

    const params = {
      key: apiKey,
      location,
      radius: 20000,
      type: 'hospital',
      rankby: 'prominence',
    };

    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json`;
    const response = await axios.get(url, { params });
    const hospitals = response.data.results.slice(0, 8).map((place) => ({
      name: place.name,
      address: place.vicinity,
      rating: place.rating || 0,
      openingHours: place.opening_hours?.open_now === true ? 'Open now' : 'Check hours',
      location: { lat: place.geometry.location.lat, lng: place.geometry.location.lng },
      placeId: place.place_id,
    }));

    return {
      location,
      hospitals,
      summary: `Found ${hospitals.length} nearby hospitals including government and private facilities.`,
    };
  } catch (error) {
    return {
      location,
      hospitals: [],
      summary: 'Unable to fetch nearby hospitals. Please verify location and API configuration.',
    };
  }
};

module.exports = hospitalFinderAgent;
