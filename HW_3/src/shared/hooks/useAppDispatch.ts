import type { Dispatch, UnknownAction } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';

export const useAppDispatch = (): Dispatch<UnknownAction> => useDispatch();
