// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import salesReducer from "./salesSlice";
import mobileReducer from "./mobileSlice";
import investorsReducer from "./investorsSlice";
export const store = configureStore({
  reducer: {
    sales: salesReducer,
    mobiles: mobileReducer,
    investors: investorsReducer

  },
});
