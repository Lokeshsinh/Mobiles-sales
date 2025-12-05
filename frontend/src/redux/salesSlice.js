
import { createSlice } from "@reduxjs/toolkit";

const salesSlice = createSlice({
  name: "sales",
  initialState: [],
  reducers: {
    addSale: (state, action) => {
      state.push(action.payload);
    },
    deleteSale: (state, action) => {
      return state.filter(sale => sale.id !== action.payload);
    }
  }
});

export const { addSale, deleteSale } = salesSlice.actions;
export default salesSlice.reducer;
