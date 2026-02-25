import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { baseApi } from '@/shared/api/baseApi';
import { clearSession } from '@/entities/user/model/authSlice';
import { useAppDispatch } from '@/shared/hooks/useAppDispatch';

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return useCallback(() => {
    dispatch(clearSession());
    dispatch(baseApi.util.resetApiState());
    navigate('/login', { replace: true });
  }, [dispatch, navigate]);
};
