import { combineReducers, configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { baseApi } from '@/shared/api/baseApi';
import {
  clearSession,
  setCredentials,
  authReducer,
} from '@/entities/user/model/authSlice';
import {
  setLanguage,
  setPageSize,
  setTheme,
  settingsReducer,
} from '@/features/settings/preferences';
import { saveAccessToken, saveSettings } from '@/shared/lib/storage';

const rootReducer = combineReducers({
  auth: authReducer,
  settings: settingsReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: setCredentials,
  effect: (action) => {
    saveAccessToken(action.payload.accessToken);
  },
});

listenerMiddleware.startListening({
  actionCreator: clearSession,
  effect: () => {
    saveAccessToken(null);
  },
});

const persistSettings = (_action: unknown, api: { getState: () => unknown }) => {
  const settings = (api.getState() as RootState).settings;
  saveSettings(settings);
};

listenerMiddleware.startListening({ actionCreator: setLanguage, effect: persistSettings });
listenerMiddleware.startListening({ actionCreator: setTheme, effect: persistSettings });
listenerMiddleware.startListening({ actionCreator: setPageSize, effect: persistSettings });

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware, listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
