// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./favouriteslice";
import cartReducer from "./cartslice";
import authReducer from "./authSlice"; // ✅

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    cart: cartReducer,
    auth: authReducer, // ✅
  },
});
