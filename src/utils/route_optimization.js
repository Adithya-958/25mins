// Route optimization utilities

/**
 * Calculate delivery time based on distance and number of stops
 * Assumes average speed of 30 km/hr in city traffic + 5 min per stop
 */
export const calculateDeliveryTime = (distanceKm, numStops = 1) => {
  const timePerKm = 2; // minutes per km
  const timePerStop = 5; // minutes per stop
  return Math.ceil(distanceKm * timePerKm + timePerStop * numStops);
};

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in km
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Simple nearest neighbor algorithm for route optimization
 * Not as good as traveling salesman, but efficient for small number of stops
 */
export const optimizeRoute = (startPoint, stopPoints, endPoint) => {
  const visited = new Set();
  const optimizedRoute = [startPoint];
  let currentPoint = startPoint;

  // Greedy: always go to nearest unvisited point
  while (visited.size < stopPoints.length) {
    let nearestPoint = null;
    let nearestDistance = Infinity;

    stopPoints.forEach((point, index) => {
      if (!visited.has(index)) {
        const distance = calculateDistance(
          currentPoint.latitude,
          currentPoint.longitude,
          point.latitude,
          point.longitude
        );
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestPoint = { point, index };
        }
      }
    });

    if (nearestPoint) {
      optimizedRoute.push(nearestPoint.point);
      visited.add(nearestPoint.index);
      currentPoint = nearestPoint.point;
    }
  }

  // Finally go to end point (customer)
  optimizedRoute.push(endPoint);

  return optimizedRoute;
};

/**
 * Calculate total distance for a route
 */
export const calculateTotalDistance = (route) => {
  let totalDistance = 0;
  for (let i = 0; i < route.length - 1; i++) {
    totalDistance += calculateDistance(
      route[i].latitude,
      route[i].longitude,
      route[i + 1].latitude,
      route[i + 1].longitude
    );
  }
  return totalDistance;
};

/**
 * Calculate delivery cost based on distance
 * Base rate: ₹20 + ₹2 per km
 */
export const calculateDeliveryCost = (distanceKm) => {
  const baseRate = 20;
  const perKmRate = 2;
  return baseRate + distanceKm * perKmRate;
};

/**
 * Check if delivery is possible within 20 minutes
 */
export const canDeliverIn20Mins = (distanceKm, numStops = 1) => {
  const deliveryTime = calculateDeliveryTime(distanceKm, numStops);
  return deliveryTime <= 20;
};
