import { combineReducers } from "@reduxjs/toolkit";
import dataSlice from "./dataSlice";

export const rootReducer = combineReducers({
  data: dataSlice,
});
