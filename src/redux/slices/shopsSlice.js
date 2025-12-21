import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  shops: [],
  categories: [
    { id: 1, name: 'Medical', icon: '💊' },
    { id: 2, name: 'Stationery', icon: '📝' },
    { id: 3, name: 'Oil', icon: '🫗' },
    { id: 4, name: 'Flour', icon: '🌾' },
    { id: 5, name: 'Snacks', icon: '🍿' },
    { id: 6, name: 'Dairy', icon: '🥛' },
    { id: 7, name: 'Electronics', icon: '📱' },
    { id: 8, name: 'Beverages', icon: '☕' },
  ],
  selectedCategory: null,
  shopProducts: {},
};

const shopsSlice = createSlice({
  name: 'shops',
  initialState,
  reducers: {
    setShops: (state, action) => {
      state.shops = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setShopProducts: (state, action) => {
      const { shopId, products } = action.payload;
      state.shopProducts[shopId] = products;
    },
  },
});

export const { setShops, setSelectedCategory, setShopProducts } =
  shopsSlice.actions;
export default shopsSlice.reducer;
