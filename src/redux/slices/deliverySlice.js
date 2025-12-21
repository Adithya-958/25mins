import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  deliveryOrders: [],
  currentRoute: null,
  currentLocation: null,
  completedStops: [],
};

const deliverySlice = createSlice({
  name: 'delivery',
  initialState,
  reducers: {
    setDeliveryOrders: (state, action) => {
      state.deliveryOrders = action.payload;
    },
    setCurrentRoute: (state, action) => {
      state.currentRoute = action.payload;
    },
    updateCurrentLocation: (state, action) => {
      state.currentLocation = action.payload;
    },
    markStopCompleted: (state, action) => {
      state.completedStops.push(action.payload);
    },
    markOrderDelivered: (state, action) => {
      const order = state.deliveryOrders.find((o) => o.id === action.payload);
      if (order) {
        order.status = 'delivered';
      }
    },
  },
});

export const {
  setDeliveryOrders,
  setCurrentRoute,
  updateCurrentLocation,
  markStopCompleted,
  markOrderDelivered,
} = deliverySlice.actions;
export default deliverySlice.reducer;
