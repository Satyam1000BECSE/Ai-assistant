// redux/statsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const statsSlice = createSlice({
  name: "stats",
  initialState: {
    refreshKey: 0
  },
  reducers: {
    triggerStatsRefresh: (state) => {
      state.refreshKey += 1;
    }
  }
});

export const { triggerStatsRefresh } = statsSlice.actions;
export default statsSlice.reducer;