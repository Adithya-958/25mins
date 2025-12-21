// API Contracts and TypeScript Types reference
// Use these when building backend API

/**
 * Authentication Types
 */
export const AuthTypes = {
  LoginRequest: {
    email: 'string',
    password: 'string',
  },
  LoginResponse: {
    token: 'string',
    user: {
      id: 'string',
      email: 'string',
      name: 'string',
      role: 'customer|shopkeeper|delivery',
    },
  },
  SignupRequest: {
    name: 'string',
    email: 'string',
    phone: 'string',
    password: 'string',
    role: 'customer|shopkeeper|delivery',
    shopCategory: 'string', // only for shopkeepers
  },
};

/**
 * Product & Shop Types
 */
export const ShopTypes = {
  Shop: {
    id: 'string',
    name: 'string',
    category:
      'Medical|Stationery|Oil|Flour|Snacks|Dairy|Electronics|Beverages',
    location: {
      latitude: 'number',
      longitude: 'number',
    },
    rating: 'number (0-5)',
    subscriptionStatus: 'boolean',
    owner_id: 'string',
  },
  Product: {
    id: 'string',
    shopId: 'string',
    name: 'string',
    price: 'number',
    description: 'string',
    stock: 'number',
  },
};

/**
 * Order Types
 */
export const OrderTypes = {
  OrderItem: {
    productId: 'string',
    shopId: 'string',
    productName: 'string',
    quantity: 'number',
    price: 'number',
  },
  CreateOrderRequest: {
    customerId: 'string',
    items: ['OrderItem'],
    shops: ['shopId'], // array of shop IDs involved
    deliveryLocation: {
      latitude: 'number',
      longitude: 'number',
      address: 'string',
    },
  },
  Order: {
    id: 'string',
    customerId: 'string',
    items: ['OrderItem'],
    status: 'pending|confirmed|pickup|in_transit|delivered|cancelled',
    totalAmount: 'number',
    deliveryPersonId: 'string|null',
    createdAt: 'timestamp',
    updatedAt: 'timestamp',
  },
};

/**
 * Payment Types
 */
export const PaymentTypes = {
  PaymentIntentRequest: {
    orderId: 'string',
    amount: 'number',
    currency: 'string (inr)',
  },
  PaymentIntentResponse: {
    clientSecret: 'string',
    publishableKey: 'string',
  },
  PaymentConfirmRequest: {
    orderId: 'string',
    paymentIntentId: 'string',
  },
};

/**
 * Delivery Types
 */
export const DeliveryTypes = {
  DeliveryAssignment: {
    orderId: 'string',
    deliveryPersonId: 'string',
    route: [
      {
        type: 'shop|customer',
        location: { latitude: 'number', longitude: 'number' },
        address: 'string',
      },
    ],
    estimatedTime: 'number (minutes)',
  },
  DeliveryStatus: {
    orderId: 'string',
    status: 'assigned|in_transit|collected_from_shop|delivered',
    currentLocation: {
      latitude: 'number',
      longitude: 'number',
    },
    timestamp: 'timestamp',
  },
};

/**
 * Notification Types
 */
export const NotificationTypes = {
  OrderNotification: {
    orderId: 'string',
    shopkeeperIds: ['string'],
    title: 'string',
    body: 'string',
    items: ['OrderItem'],
  },
  DeliveryNotification: {
    orderId: 'string',
    deliveryPersonId: 'string',
    title: 'string',
    body: 'string',
  },
};

/**
 * API Endpoints to Implement
 */
export const APIEndpoints = {
  // Auth
  'POST /auth/login': 'AuthTypes.LoginResponse',
  'POST /auth/signup': 'AuthTypes.LoginResponse',
  'POST /auth/logout': 'boolean',
  'GET /auth/me': 'User',

  // Shops & Products
  'GET /shops': '[Shop]',
  'GET /shops/:id': 'Shop',
  'GET /shops/:id/products': '[Product]',
  'POST /shops': 'Shop', // shopkeeper only
  'PUT /shops/:id': 'Shop', // shopkeeper only

  // Orders
  'POST /orders': 'OrderTypes.Order',
  'GET /orders': '[Order]',
  'GET /orders/:id': 'Order',
  'PUT /orders/:id/status': 'Order',
  'GET /orders/:id/tracking': 'DeliveryStatus',

  // Payments
  'POST /payments/intent': 'PaymentIntentResponse',
  'POST /payments/confirm': 'Payment',
  'GET /payments/:id': 'Payment',

  // Delivery
  'GET /deliveries/assigned': '[Order]',
  'PUT /deliveries/:orderId/status': 'DeliveryStatus',
  'GET /deliveries/:orderId/route': 'DeliveryAssignment',

  // Notifications
  'POST /notifications/fcm-token': 'boolean',
};

/**
 * Firebase Firestore Collection Structure
 */
export const FirestoreCollections = {
  'customers/': {
    userId: 'string',
    name: 'string',
    email: 'string',
    phone: 'string',
    location: { latitude: 'number', longitude: 'number' },
    walletBalance: 'number',
    createdAt: 'timestamp',
  },
  'shopkeepers/': {
    userId: 'string',
    shopName: 'string',
    category: 'string',
    location: { latitude: 'number', longitude: 'number' },
    subscriptionStatus: 'boolean',
    subscriptionEndDate: 'timestamp',
    rating: 'number',
    createdAt: 'timestamp',
  },
  'deliveryPersons/': {
    userId: 'string',
    name: 'string',
    phone: 'string',
    location: { latitude: 'number', longitude: 'number' },
    rating: 'number',
    earnings: 'number',
    totalDeliveries: 'number',
    isActive: 'boolean',
    createdAt: 'timestamp',
  },
  'orders/': {
    customerId: 'string',
    items: '[{productId, shopId, quantity, price}]',
    status: 'pending|confirmed|pickup|in_transit|delivered',
    totalAmount: 'number',
    deliveryPersonId: 'string|null',
    createdAt: 'timestamp',
  },
  'shops/': {
    name: 'string',
    category: 'string',
    ownerId: 'string',
    location: { latitude: 'number', longitude: 'number' },
    rating: 'number',
    products: '[productId]',
  },
};

/**
 * Firestore Realtime Database (for live updates)
 */
export const RealtimeDatabasePaths = {
  '/deliveries/{orderId}/currentLocation': {
    latitude: 'number',
    longitude: 'number',
    updatedAt: 'timestamp',
  },
  '/orders/{orderId}/status': {
    status: 'string',
    updatedAt: 'timestamp',
  },
  '/deliveryPersons/{userId}/isOnline': 'boolean',
};

export default {
  AuthTypes,
  ShopTypes,
  OrderTypes,
  PaymentTypes,
  DeliveryTypes,
  NotificationTypes,
  APIEndpoints,
  FirestoreCollections,
  RealtimeDatabasePaths,
};
