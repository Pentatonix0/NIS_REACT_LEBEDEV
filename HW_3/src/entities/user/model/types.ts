export interface User {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
}

export interface AuthState {
  accessToken: string | null;
  currentUser: User | null;
  isInitialized: boolean;
}
