import { configureStore } from "@reduxjs/toolkit";
// import { useDispatch, useSelector } from "react-redux";
import categoryReducer from "./createCategorySlice";

export const useStore = configureStore({
  reducer: {
    category: categoryReducer,
  },
});

export default useStore;
