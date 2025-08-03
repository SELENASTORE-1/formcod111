import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { OrderFormData } from '../types';
import { products } from '../data';
import { submitOrder } from '../api';
import ProductSelection from './ProductSelection';
import SuccessMessage from './SuccessMessage';

const OrderForm = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | undefined>();
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [productError, setProductError] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<OrderFormData>();

  const onSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setProductError(undefined);
  };

  const onSubmit: SubmitHandler<OrderFormData> = async (data) => {
    // Validate product selection
    if (!selectedProductId) {
      setProductError(t('form.errors.selectProduct'));
      return;
    }

    // Add product ID to form data
    const orderData: OrderFormData = {
      ...data,
      productId: selectedProductId
    };

    setIsSubmitting(true);

    try {
      const response = await submitOrder(orderData);
      
      if (response.success) {
        setIsSuccess(true);
        setOrderId(response.orderId);
      } else {
        // Handle error
        console.error('Order submission failed:', response.error);
        alert(response.error || 'Failed to submit order. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset();
    setSelectedProductId(null);
    setProductError(undefined);
    setIsSuccess(false);
    setOrderId(undefined);
  };

  if (isSuccess) {
    return <SuccessMessage orderId={orderId} onReset={handleReset} />;
  }

  return (
    <div className="form-container">
      <h1 className="form-title text-2xl font-bold mb-6">{t('app.title')}</h1>
      <p className="text-center mb-6">{t('app.subtitle')}</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-xl font-semibold mb-4">{t('form.personalInfo')}</h2>
        
        {/* Name Field */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">{t('form.name')}</label>
          <input
            id="name"
            type="text"
            className="form-input"
            {...register('name', {
              required: t('form.errors.required'),
              minLength: {
                value: 3,
                message: t('form.errors.minLength', { min: 3 })
              },
              maxLength: {
                value: 50,
                message: t('form.errors.maxLength', { max: 50 })
              }
            })}
          />
          {errors.name && <div className="form-error">{errors.name.message}</div>}
        </div>

        {/* Phone Field */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label">{t('form.phone')}</label>
          <input
            id="phone"
            type="tel"
            className="form-input"
            {...register('phone', {
              required: t('form.errors.required'),
              pattern: {
                value: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
                message: t('form.errors.invalidPhone')
              }
            })}
          />
          {errors.phone && <div className="form-error">{errors.phone.message}</div>}
        </div>

        {/* Address Field */}
        <div className="form-group">
          <label htmlFor="address" className="form-label">{t('form.address')}</label>
          <input
            id="address"
            type="text"
            className="form-input"
            {...register('address', {
              required: t('form.errors.required'),
              minLength: {
                value: 5,
                message: t('form.errors.minLength', { min: 5 })
              },
              maxLength: {
                value: 100,
                message: t('form.errors.maxLength', { max: 100 })
              }
            })}
          />
          {errors.address && <div className="form-error">{errors.address.message}</div>}
        </div>

        {/* City Field */}
        <div className="form-group">
          <label htmlFor="city" className="form-label">{t('form.city')}</label>
          <input
            id="city"
            type="text"
            className="form-input"
            {...register('city', {
              required: t('form.errors.required')
            })}
          />
          {errors.city && <div className="form-error">{errors.city.message}</div>}
        </div>

        {/* Country Field */}
        <div className="form-group">
          <label htmlFor="country" className="form-label">{t('form.country')}</label>
          <input
            id="country"
            type="text"
            className="form-input"
            {...register('country', {
              required: t('form.errors.required')
            })}
          />
          {errors.country && <div className="form-error">{errors.country.message}</div>}
        </div>

        {/* Product Selection */}
        <ProductSelection
          products={products}
          selectedProductId={selectedProductId}
          onSelectProduct={onSelectProduct}
          error={productError}
        />

        {/* Quantity Field */}
        <div className="form-group">
          <label htmlFor="quantity" className="form-label">{t('form.quantity')}</label>
          <input
            id="quantity"
            type="number"
            className="form-input"
            min="1"
            max="10"
            defaultValue="1"
            {...register('quantity', {
              required: t('form.errors.required'),
              min: {
                value: 1,
                message: t('form.errors.minQuantity', { min: 1 })
              },
              max: {
                value: 10,
                message: t('form.errors.maxQuantity', { max: 10 })
              },
              valueAsNumber: true
            })}
          />
          {errors.quantity && <div className="form-error">{errors.quantity.message}</div>}
        </div>

        {/* Notes Field */}
        <div className="form-group">
          <label htmlFor="notes" className="form-label">{t('form.notes')}</label>
          <textarea
            id="notes"
            className="form-input"
            rows={3}
            {...register('notes')}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="form-button mt-6"
          disabled={isSubmitting}
        >
          {isSubmitting ? t('form.submitting') : t('form.submit')}
        </button>
      </form>
    </div>
  );
};

export default OrderForm;