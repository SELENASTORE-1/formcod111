import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Product } from '../types';

interface ProductSelectionProps {
  products: Product[];
  selectedProductId: string | null;
  onSelectProduct: (productId: string) => void;
  error?: string;
}

const ProductSelection = ({
  products,
  selectedProductId,
  onSelectProduct,
  error
}: ProductSelectionProps) => {
  const { t } = useTranslation();

  return (
    <div className="form-group">
      <h3 className="text-lg font-medium mb-2">{t('form.productSelection')}</h3>
      
      <div className="product-grid">
        {products.map((product) => (
          <div
            key={product.id}
            className={`product-card ${selectedProductId === product.id ? 'selected' : ''}`}
            onClick={() => onSelectProduct(product.id)}
          >
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <div className="product-name">{product.name}</div>
            <div className="product-price">
              {t('products.price', { price: product.price.toFixed(2) })}
            </div>
          </div>
        ))}
      </div>
      
      {error && <div className="form-error">{error}</div>}
    </div>
  );
};

export default ProductSelection;