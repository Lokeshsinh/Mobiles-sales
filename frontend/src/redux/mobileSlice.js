import { createSlice } from "@reduxjs/toolkit";

const loadMobiles = () => {
  try {
    const serialized = localStorage.getItem("mobiles");
    return serialized ? JSON.parse(serialized) : [];
  } catch {
    return [];
  }
};

const saveMobiles = (mobiles) => {
  try {
    localStorage.setItem("mobiles", JSON.stringify(mobiles));
  } catch {}
};

const mobileSlice = createSlice({
  name: "mobiles",
  initialState: loadMobiles(),
  reducers: {
    addMobile: (state, action) => {
      state.push({ id: Date.now(), ...action.payload });
      saveMobiles(state);
    },
    deleteMobile: (state, action) => {
      const newState = state.filter((m) => m.id !== action.payload);
      saveMobiles(newState);
      return newState;
    },
  },
});

export const { addMobile, deleteMobile } = mobileSlice.actions;
export default mobileSlice.reducer;
