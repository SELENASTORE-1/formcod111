import { useTranslation } from 'react-i18next';

interface SuccessMessageProps {
  orderId?: string;
  onReset: () => void;
}

const SuccessMessage = ({ orderId, onReset }: SuccessMessageProps) => {
  const { t } = useTranslation();

  return (
    <div className="success-message">
      <div className="success-icon">✓</div>
      <h2 className="text-xl font-bold mb-2">{t('form.success')}</h2>
      <p className="mb-4">{t('form.successMessage')}</p>
      {orderId && (
        <p className="mb-4">
          <strong>{t('Order ID')}: </strong> {orderId}
        </p>
      )}
      <button
        onClick={onReset}
        className="form-button"
      >
        {t('form.backToForm')}
      </button>
    </div>
  );
};

export default SuccessMessage;