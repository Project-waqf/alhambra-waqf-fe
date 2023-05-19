import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  booking: [],
};
export const createBookingPaymentSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setIsBooking: (state, action) => {
      state.booking = action.payload;
    },
  },
});
export const { setIsNews } = createBookingPaymentSlice.actions;
export default createBookingPaymentSlice.reducer;
