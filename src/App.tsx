import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import OrderForm from './components/OrderForm'
import LanguageSwitcher from './components/LanguageSwitcher'

function App() {
  const { i18n } = useTranslation()

  // Set document direction based on language
  useEffect(() => {
    document.documentElement.dir = i18n.dir()
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return (
    <div className="app-container">
      <LanguageSwitcher />
      <OrderForm />
    </div>
  )
}

export default App