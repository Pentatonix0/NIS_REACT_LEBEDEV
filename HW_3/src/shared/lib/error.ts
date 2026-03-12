import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

const isFetchBaseQueryError = (error: unknown): error is FetchBaseQueryError =>
  typeof error === 'object' && error !== null && 'status' in error;

export const getApiErrorCode = (error: unknown): string => {
  if (!isFetchBaseQueryError(error)) {
    return 'unknown';
  }

  if (typeof error.status === 'string') {
    return error.status;
  }

  if ('data' in error) {
    const data = error.data as { message?: string } | undefined;
    if (data?.message) {
      const lower = data.message.toLowerCase();
      if (lower.includes('invalid credentials')) {
        return 'invalidCredentials';
      }
      if (lower.includes('token')) {
        return 'unauthorized';
      }
    }
  }

  if (error.status === 401) {
    return 'unauthorized';
  }

  return 'unknown';
};
