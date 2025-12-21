import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';
import ordersReducer from './slices/ordersSlice';
import deliveryReducer from './slices/deliverySlice';
import shopsReducer from './slices/shopsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    orders: ordersReducer,
    delivery: deliveryReducer,
    shops: shopsReducer,
  },
});
