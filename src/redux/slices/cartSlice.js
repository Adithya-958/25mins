import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // { productId, shopId, quantity, price, shop }
  totalAmount: 0,
  shops: {}, // { shopId: { name, category } }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, shop } = action.payload;
      const existingItem = state.items.find(
        (item) => item.productId === product.id && item.shopId === shop.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          productId: product.id,
          shopId: shop.id,
          quantity: 1,
          price: product.price,
          productName: product.name,
          shopName: shop.name,
        });
      }

      if (!state.shops[shop.id]) {
        state.shops[shop.id] = { name: shop.name, category: shop.category };
      }

      state.totalAmount = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
    removeFromCart: (state, action) => {
      const { productId, shopId } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.productId === productId && item.shopId === shopId)
      );
      state.totalAmount = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
    updateQuantity: (state, action) => {
      const { productId, shopId, quantity } = action.payload;
      const item = state.items.find(
        (i) => i.productId === productId && i.shopId === shopId
      );
      if (item) {
        item.quantity = quantity;
        state.totalAmount = state.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.shops = {};
      state.totalAmount = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
