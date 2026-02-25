import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProductCard, useGetProductsQuery } from '@/entities/product';
import { useProductsParams } from '@/features/products/filters/model/useProductsParams';
import { selectSettingsPageSize } from '@/features/settings/preferences';
import { getApiErrorCode } from '@/shared/lib/error';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { Alert } from '@/shared/ui/alert';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { EmptyState } from '@/shared/ui/empty-state';
import { Input } from '@/shared/ui/input';
import { Pagination } from '@/shared/ui/pagination';
import { Spinner } from '@/shared/ui/spinner';
import './products-page.css';

const ProductsPage = (): JSX.Element => {
  const { t } = useTranslation();
  const pageSize = useAppSelector(selectSettingsPageSize);
  const { params, skip, setPage, setSearch } = useProductsParams(pageSize);
  const [inputSearch, setInputSearch] = useState(params.search);

  useEffect(() => {
    setInputSearch(params.search);
  }, [params.search]);

  const { data, isLoading, isFetching, isError, error } = useGetProductsQuery({
    search: params.search,
    limit: pageSize,
    skip,
  });

  const totalPages = useMemo(() => {
    if (!data) {
      return 1;
    }
    return Math.max(1, Math.ceil(data.total / pageSize));
  }, [data, pageSize]);

  const handleSearch = () => {
    setSearch(inputSearch);
  };

  const handleClearSearch = () => {
    setInputSearch('');
    setSearch('');
  };

  return (
    <section className="products-page">
      <header className="products-page__header">
        <h1>{t('products.title')}</h1>
      </header>

      <Card className="products-page__filters">
        <Input
          id="products-search"
          label={t('products.searchLabel')}
          placeholder={t('products.searchPlaceholder')}
          value={inputSearch}
          onChange={(event) => setInputSearch(event.target.value)}
        />

        <div className="products-page__filter-actions">
          <Button onClick={handleSearch}>{t('products.searchButton')}</Button>
          <Button variant="secondary" onClick={handleClearSearch}>
            {t('products.clearButton')}
          </Button>
        </div>
      </Card>

      {(isLoading || isFetching) && (
        <div className="products-page__status">
          <Spinner />
        </div>
      )}

      {isError ? (
        <Alert type="error">{t(`errors.${getApiErrorCode(error)}`)}</Alert>
      ) : null}

      {!isLoading && data && data.products.length === 0 ? (
        <EmptyState title={t('products.emptyTitle')}>{t('products.emptyDescription')}</EmptyState>
      ) : null}

      <div className="products-page__list">
        {data?.products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>

      <Pagination
        currentPage={params.page}
        totalPages={totalPages}
        onPageChange={setPage}
        prevLabel={t('common.prev')}
        nextLabel={t('common.next')}
      />
    </section>
  );
};

export default ProductsPage;
