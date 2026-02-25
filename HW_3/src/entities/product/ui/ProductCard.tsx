import { Link } from 'react-router-dom';
import type { Product } from '@/entities/product/model/types';
import { formatMoney } from '@/shared/lib/format';
import { Card } from '@/shared/ui/card';
import './product-card.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps): JSX.Element => (
  <Card className="product-card">
    <img className="product-card__image" src={product.thumbnail} alt={product.title} loading="lazy" />
    <div className="product-card__content">
      <h3 className="product-card__title">
        <Link to={`/products/${product.id}`}>{product.title}</Link>
      </h3>
      <p className="product-card__meta">{product.category}</p>
      <p className="product-card__price">{formatMoney(product.price)}</p>
      <p className="product-card__rating">Rating: {product.rating.toFixed(1)}</p>
    </div>
  </Card>
);
