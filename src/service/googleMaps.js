import axios from 'axios';

const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY';

const mapsAPI = axios.create({
  baseURL: 'https://maps.googleapis.com/maps/api',
});

// Calculate optimized route through multiple stops
export const getOptimizedRoute = async (origin, stops, destination) => {
  try {
    const waypointsParam = stops
      .map((stop) => `${stop.latitude},${stop.longitude}`)
      .join('|');

    const response = await mapsAPI.get('/directions/json', {
      params: {
        origin: `${origin.latitude},${origin.longitude}`,
        destination: `${destination.latitude},${destination.longitude}`,
        waypoints: `optimize:true|${waypointsParam}`,
        key: GOOGLE_MAPS_API_KEY,
      },
    });

    if (response.data.routes.length > 0) {
      return {
        distance: response.data.routes[0].legs.reduce(
          (sum, leg) => sum + leg.distance.value,
          0
        ) / 1000, // in km
        duration: response.data.routes[0].legs.reduce(
          (sum, leg) => sum + leg.duration.value,
          0
        ) / 60, // in minutes
        legs: response.data.routes[0].legs,
        polyline: response.data.routes[0].overview_polyline.points,
      };
    }
  } catch (error) {
    console.error('Error getting optimized route:', error);
  }
};

// Get distance matrix between multiple points
export const getDistanceMatrix = async (origins, destinations) => {
  try {
    const response = await mapsAPI.get('/distancematrix/json', {
      params: {
        origins: origins.map((o) => `${o.latitude},${o.longitude}`).join('|'),
        destinations: destinations
          .map((d) => `${d.latitude},${d.longitude}`)
          .join('|'),
        key: GOOGLE_MAPS_API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error getting distance matrix:', error);
  }
};

// Estimate delivery time
export const estimateDeliveryTime = (distanceKm) => {
  // Assume average 30 km/hr in city traffic + 5 min buffer per shop
  const timePerKm = 2; // minutes per km
  return Math.ceil(distanceKm * timePerKm) + 5;
};

export default mapsAPI;
