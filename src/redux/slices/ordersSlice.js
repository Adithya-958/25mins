import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  currentOrder: null,
  customerOrders: [],
  shopkeeperOrders: [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    createOrder: (state, action) => {
      state.currentOrder = {
        id: action.payload.id,
        customerId: action.payload.customerId,
        items: action.payload.items,
        shops: action.payload.shops,
        totalAmount: action.payload.totalAmount,
        status: 'pending', // pending -> confirmed -> pickup -> in_transit -> delivered
        createdAt: new Date().toISOString(),
        deliveryPersonId: null,
        estimatedDelivery: null,
        route: null,
      };
      state.orders.push(state.currentOrder);
    },
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        order.status = status;
      }
    },
    assignDeliveryPerson: (state, action) => {
      const { orderId, deliveryPersonId, route } = action.payload;
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        order.deliveryPersonId = deliveryPersonId;
        order.route = route;
        order.estimatedDelivery = action.payload.estimatedDelivery;
      }
    },
    setCustomerOrders: (state, action) => {
      state.customerOrders = action.payload;
    },
    setShopkeeperOrders: (state, action) => {
      state.shopkeeperOrders = action.payload;
    },
  },
});

export const {
  createOrder,
  updateOrderStatus,
  assignDeliveryPerson,
  setCustomerOrders,
  setShopkeeperOrders,
} = ordersSlice.actions;
export default ordersSlice.reducer;
