import { createSlice } from "@reduxjs/toolkit";


const loadInvestors = () => {
  try {
    const serialized = localStorage.getItem("investors");
    return serialized ? JSON.parse(serialized) : [];
  } catch {
    return [];
  }
};


const saveInvestors = (investors) => {
  try {
    localStorage.setItem("investors", JSON.stringify(investors));
  } catch {}
};

const investorsSlice = createSlice({
  name: "investors",
  initialState: loadInvestors(),
  reducers: {
    addInvestor: (state, action) => {
      state.push({ id: Date.now(), ...action.payload });
      saveInvestors(state);
    },
    deleteInvestor: (state, action) => {
      const newState = state.filter((inv) => inv.id !== action.payload);
      saveInvestors(newState);
      return newState;
    },
  },
});

export const { addInvestor, deleteInvestor } = investorsSlice.actions;
export default investorsSlice.reducer;
