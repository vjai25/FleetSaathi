import { useApp } from '../store/AppContext'
import { translations } from '../i18n/translations'

export const useTranslation = () => {
  const { language } = useApp()

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key
  }

  return { t, language }
}

