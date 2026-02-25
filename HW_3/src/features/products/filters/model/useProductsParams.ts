import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

const DEFAULT_PAGE = 1;

interface Params {
  search: string;
  page: number;
}

export const useProductsParams = (pageSize: number) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const params = useMemo<Params>(() => {
    const rawSearch = searchParams.get('search') ?? '';
    const rawPage = Number(searchParams.get('page'));
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : DEFAULT_PAGE;

    return {
      search: rawSearch,
      page,
    };
  }, [searchParams]);

  const skip = (params.page - 1) * pageSize;

  const setSearch = (nextSearch: string) => {
    const next = new URLSearchParams(searchParams);

    if (nextSearch.trim()) {
      next.set('search', nextSearch.trim());
    } else {
      next.delete('search');
    }

    next.set('page', String(DEFAULT_PAGE));
    setSearchParams(next, { replace: true });
  };

  const setPage = (page: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(page));
    setSearchParams(next, { replace: true });
  };

  return {
    params,
    pageSize,
    skip,
    setSearch,
    setPage,
  };
};
