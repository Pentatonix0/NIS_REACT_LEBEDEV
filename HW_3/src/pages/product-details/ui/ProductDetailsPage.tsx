import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetProductByIdQuery } from '@/entities/product';
import { getApiErrorCode } from '@/shared/lib/error';
import { formatMoney } from '@/shared/lib/format';
import { Alert } from '@/shared/ui/alert';
import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';
import { EmptyState } from '@/shared/ui/empty-state';
import { Spinner } from '@/shared/ui/spinner';
import './product-details-page.css';

const ProductDetailsPage = (): JSX.Element => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();

  const numericId = Number(id);

  const { data, isLoading, isError, error } = useGetProductByIdQuery(numericId, {
    skip: Number.isNaN(numericId),
  });

  if (isLoading) {
    return (
      <div className="product-details-page__status">
        <Spinner />
      </div>
    );
  }

  if (Number.isNaN(numericId)) {
    return <EmptyState title={t('product.notFound')} />;
  }

  if (isError) {
    return <Alert type="error">{t(`errors.${getApiErrorCode(error)}`)}</Alert>;
  }

  if (!data) {
    return <EmptyState title={t('product.notFound')} />;
  }

  return (
    <section className="product-details-page">
      <Card className="product-details-page__card">
        <img className="product-details-page__image" src={data.thumbnail} alt={data.title} />

        <div className="product-details-page__content">
          <h1>{data.title}</h1>
          <p>{data.description}</p>
          <ul>
            <li>
              <strong>{t('product.price')}:</strong> {formatMoney(data.price)}
            </li>
            <li>
              <strong>{t('product.rating')}:</strong> {data.rating.toFixed(1)}
            </li>
            <li>
              <strong>{t('product.category')}:</strong> {data.category}
            </li>
            {data.brand ? (
              <li>
                <strong>{t('product.brand')}:</strong> {data.brand}
              </li>
            ) : null}
          </ul>

          <Link to="/products">
            <Button variant="secondary">{t('product.back')}</Button>
          </Link>
        </div>
      </Card>
    </section>
  );
};

export default ProductDetailsPage;
