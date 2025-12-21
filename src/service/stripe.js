import axios from 'axios';

const STRIPE_SECRET_KEY = process.env.EXPO_PUBLIC_STRIPE_SECRET_KEY;
const STRIPE_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY;

const stripeAPI = axios.create({
  baseURL: 'https://api.stripe.com/v1',
  auth: {
    username: STRIPE_SECRET_KEY,
    password: '',
  },
});

// NOTE: In production, create payment intents on your backend server
// This is for demo purposes only

export const createPaymentIntent = async (amount, metadata = {}) => {
  try {
    const response = await stripeAPI.post('/payment_intents', {
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'inr',
      metadata,
    });

    return response.data;
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
};

export const confirmPaymentIntent = async (clientSecret) => {
  try {
    const response = await stripeAPI.post(
      `/payment_intents/${clientSecret.split('_secret_')[0]}/confirm`,
      {
        client_secret: clientSecret,
      }
    );

    return response.data;
  } catch (error) {
    console.error('Error confirming payment:', error);
    throw error;
  }
};

export const createCustomer = async (email, name) => {
  try {
    const response = await stripeAPI.post('/customers', {
      email,
      name,
    });

    return response.data;
  } catch (error) {
    console.error('Error creating customer:', error);
    throw error;
  }
};

export const handlePayment = async (amount, description) => {
  // TODO: Integrate with native Stripe SDK for card details
  // This is a placeholder implementation

  try {
    const intent = await createPaymentIntent(amount, { description });
    return intent;
  } catch (error) {
    console.error('Payment failed:', error);
    throw error;
  }
};

export default stripeAPI;
