import { configureStore } from "@reduxjs/toolkit"
import { baseApiSlice } from "./apiSlice/base.apislice"
import authReducer from "./slice/auth.slice"
import loginReducer from "./slice/login.slice"

export const store = configureStore({
    reducer: {
        [baseApiSlice.reducerPath]: baseApiSlice.reducer,
        auth: authReducer,
        login: loginReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(baseApiSlice.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch