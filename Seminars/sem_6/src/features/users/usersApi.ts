import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { User, UserPayload } from "../../types/user";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL
  }),
  tagTypes: ["Users"],
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => "/users",
      providesTags: (result) =>
        result
          ? [
              ...result.map((user) => ({ type: "Users" as const, id: user.id })),
              { type: "Users" as const, id: "LIST" }
            ]
          : [{ type: "Users" as const, id: "LIST" }],
      transformResponse: (response: User[]) =>
        response.map((user) => ({
          id: user.id,
          name: user.name,
          email: user.email
        }))
    }),
    createUser: builder.mutation<User, UserPayload>({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body
      }),
      async onQueryStarted(_newUser, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          dispatch(
            usersApi.util.updateQueryData("getUsers", undefined, (draft) => {
              draft.unshift({
                ...data,
                id: data.id || Date.now()
              });
            })
          );
        } catch {
          return;
        }
      }
    }),
    updateUser: builder.mutation<User, User>({
      query: ({ id, ...body }) => ({
        url: `/users/${id}`,
        method: "PUT",
        body: { id, ...body }
      }),
      async onQueryStarted(updatedUser, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          dispatch(
            usersApi.util.updateQueryData("getUsers", undefined, (draft) => {
              const user = draft.find((item) => item.id === updatedUser.id);

              if (user) {
                user.name = data.name;
                user.email = data.email;
              }
            })
          );
        } catch {
          return;
        }
      }
    })
  })
});

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation
} = usersApi;
