import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  category: [],
};
export const createCategorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setIsCategory: (state, action) => {
      state.category = action.payload;
    },
  },
});
export const { setIsCategory } = createCategorySlice.actions;
export default createCategorySlice.reducer;
