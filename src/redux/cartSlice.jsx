import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  total: 0
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cartItems.push(action.payload);
      state.total += action.payload.price;
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        item => item.id !== action.payload.id
      );
      state.total -= action.payload.price;
    },

    clearCart: (state) => {
      state.cartItems = [];
      state.total = 0;
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
