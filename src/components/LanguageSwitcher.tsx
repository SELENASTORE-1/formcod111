import { useTranslation } from 'react-i18next'

const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation()
  
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  return (
    <div className="language-switcher">
      <button
        className={`language-button ${i18n.language === 'ar' ? 'active' : ''}`}
        onClick={() => changeLanguage('ar')}
      >
        {t('languages.ar')}
      </button>
      <button
        className={`language-button ${i18n.language === 'en' ? 'active' : ''}`}
        onClick={() => changeLanguage('en')}
      >
        {t('languages.en')}
      </button>
      <button
        className={`language-button ${i18n.language === 'fr' ? 'active' : ''}`}
        onClick={() => changeLanguage('fr')}
      >
        {t('languages.fr')}
      </button>
    </div>
  )
}

export default LanguageSwitcher