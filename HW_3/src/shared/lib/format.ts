export const formatMoney = (value: number): string => `$${value.toFixed(2)}`;

export const toFullName = (firstName?: string, lastName?: string): string =>
  [firstName, lastName].filter(Boolean).join(' ').trim();
