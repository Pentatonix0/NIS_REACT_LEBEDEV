import { useSelector } from 'react-redux';
import type { RootStateSchema } from '@/shared/types/store';

export const useAppSelector = <TSelected>(selector: (state: RootStateSchema) => TSelected): TSelected =>
  useSelector(selector);
