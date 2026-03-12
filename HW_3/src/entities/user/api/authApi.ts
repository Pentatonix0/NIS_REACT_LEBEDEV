import { baseApi } from '@/shared/api/baseApi';
import type { User } from '@/entities/user/model/types';

interface LoginRequest {
  username: string;
  password: string;
}

interface RawLoginResponse extends User {
  token?: string;
  accessToken?: string;
}

interface LoginResponse {
  accessToken: string;
  user: User;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (payload) => ({
        url: '/auth/login',
        method: 'POST',
        body: payload,
      }),
      transformResponse: (response: RawLoginResponse): LoginResponse => {
        const accessToken = response.accessToken ?? response.token;
        if (!accessToken) {
          throw new Error('Missing token in login response');
        }

        const { token, accessToken: ignoredAccessToken, ...user } = response;
        void token;
        void ignoredAccessToken;

        return {
          accessToken,
          user,
        };
      },
      invalidatesTags: ['AuthUser'],
    }),
    getCurrentUser: builder.query<User, void>({
      query: () => ({
        url: '/auth/me',
        method: 'GET',
      }),
      providesTags: ['AuthUser'],
    }),
  }),
  overrideExisting: false,
});

export const { useLoginMutation, useGetCurrentUserQuery } = authApi;
