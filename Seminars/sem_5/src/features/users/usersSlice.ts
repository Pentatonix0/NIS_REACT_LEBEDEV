import { PayloadAction, createSelector, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../../app/store";
import { User } from "../../types/user";

interface UsersState {
  items: User[];
}

interface UpdateUserNamePayload {
  id: string;
  name: string;
}

const initialState: UsersState = {
  items: [
    {
      id: "1",
      name: "Анна Смирнова",
      email: "anna.smirnova@example.com",
      role: "Frontend Developer",
      city: "Москва"
    },
    {
      id: "2",
      name: "Максим Орлов",
      email: "maxim.orlov@example.com",
      role: "UI Designer",
      city: "Казань"
    },
    {
      id: "3",
      name: "Екатерина Белова",
      email: "ekaterina.belova@example.com",
      role: "Project Manager",
      city: "Санкт-Петербург"
    }
  ]
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    updateUserName: (state, action: PayloadAction<UpdateUserNamePayload>) => {
      const user = state.items.find((item) => item.id === action.payload.id);

      if (user) {
        user.name = action.payload.name;
      }
    }
  }
});

export const { updateUserName } = usersSlice.actions;

const selectUsersState = (state: RootState) => state.users;

export const selectUsers = createSelector([selectUsersState], (usersState) => usersState.items);

export const selectUserById = createSelector(
  [selectUsers, (_state: RootState, userId: string) => userId],
  (users, userId) => users.find((user) => user.id === userId) ?? null
);

export default usersSlice.reducer;
