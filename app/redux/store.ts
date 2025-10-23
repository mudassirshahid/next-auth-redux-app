import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import logger from "redux-logger"; 

// Create a root reducer
const rootReducer = combineReducers({
  auth: authReducer,
});

// Set up persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

// Wrap rootReducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) => {
    // Get the default middleware (this returns the strict Tuple type)
    let middleware = getDefaultMiddleware({
      serializableCheck: false,
    });

    // Conditionally add the logger
    if (
      process.env.NODE_ENV !== "production" &&
      typeof window !== "undefined"
    ) {
      return middleware.concat(logger);
    }

    // Return the original default middleware if logger is not added
    return middleware;
  },
});

// create the persistor
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



// persistor ✔
// api seperate file ✔
// logger ✔
// axios intercepter
// form
// zod
