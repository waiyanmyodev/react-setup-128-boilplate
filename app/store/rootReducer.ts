import { combineReducers } from "@reduxjs/toolkit";

import { baseApi } from "~/services/api/baseApi";
import authReducer from "~/features/auth/store/authSlice";

export const rootReducer = combineReducers({
  auth: authReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});
