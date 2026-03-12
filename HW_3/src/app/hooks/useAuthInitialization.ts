import { useEffect } from 'react';
import { useGetCurrentUserQuery } from '@/entities/user/api/authApi';
import {
  clearSession,
  selectAccessToken,
  selectIsAuthInitialized,
  setAuthInitialized,
  setCurrentUser,
} from '@/entities/user/model/authSlice';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';
import { useAppSelector } from '@/shared/hooks/useAppSelector';

export const useAuthInitialization = (): void => {
  const dispatch = useAppDispatch();
  const token = useAppSelector(selectAccessToken);
  const initialized = useAppSelector(selectIsAuthInitialized);

  const { data, error, isSuccess, isError, isLoading, isUninitialized } = useGetCurrentUserQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (initialized) {
      return;
    }

    if (!token) {
      dispatch(setAuthInitialized(true));
      return;
    }

    if (isSuccess && data) {
      dispatch(setCurrentUser(data));
      dispatch(setAuthInitialized(true));
      return;
    }

    if (isError && error) {
      dispatch(clearSession());
      dispatch(setAuthInitialized(true));
      return;
    }

    if (!isLoading && !isUninitialized && !data) {
      dispatch(setAuthInitialized(true));
    }
  }, [data, dispatch, error, initialized, isError, isLoading, isSuccess, isUninitialized, token]);
};
