import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadAccessToken } from '@/shared/lib/storage';
import type { AuthState, User } from './types';

interface CredentialsPayload {
  accessToken: string;
  user: User;
}

const initialState: AuthState = {
  accessToken: loadAccessToken(),
  currentUser: null,
  isInitialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<CredentialsPayload>) => {
      state.accessToken = action.payload.accessToken;
      state.currentUser = action.payload.user;
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
    },
    clearSession: (state) => {
      state.accessToken = null;
      state.currentUser = null;
    },
    setAuthInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
  },
});

export const { setCredentials, setCurrentUser, clearSession, setAuthInitialized } = authSlice.actions;
export const authReducer = authSlice.reducer;

interface AuthSliceState {
  auth: AuthState;
}

export const selectAuthState = (state: AuthSliceState): AuthState => state.auth;
export const selectAccessToken = (state: AuthSliceState): string | null => state.auth.accessToken;
export const selectCurrentUser = (state: AuthSliceState): User | null => state.auth.currentUser;
export const selectIsAuthenticated = (state: AuthSliceState): boolean => Boolean(state.auth.accessToken);
export const selectIsAuthInitialized = (state: AuthSliceState): boolean => state.auth.isInitialized;
