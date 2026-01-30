import { useApp } from '../store/AppContext'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from '../hooks/useTranslation'
import Card from '../components/Card'
import Button from '../components/Button'
import { Settings, Globe, Download, Info, Trash2, LogOut, User } from 'lucide-react'

const More = () => {
  const { language, setLanguage, drivers, cabs, payments, expenses, owner, logout } = useApp()
  const { t } = useTranslation()
  const navigate = useNavigate()

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout()
      navigate('/login')
    }
  }

  const handleExportData = () => {
    const data = {
      drivers,
      cabs,
      payments,
      expenses,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fleetsaathi-export-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleClearData = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all data? This action cannot be undone.'
      )
    ) {
      localStorage.removeItem('fleetsaathi_drivers')
      localStorage.removeItem('fleetsaathi_cabs')
      localStorage.removeItem('fleetsaathi_payments')
      localStorage.removeItem('fleetsaathi_expenses')
      window.location.reload()
    }
  }

  const handleLanguageChange = (lang) => {
    if (lang === language) return // Already selected
    
    setLanguage(lang)
    
    // Visual feedback with animation
    const buttons = document.querySelectorAll('[data-lang-btn]')
    buttons.forEach(btn => {
      btn.style.transform = 'scale(0.95)'
      setTimeout(() => {
        btn.style.transform = ''
        btn.classList.add('animate-pulse')
        setTimeout(() => btn.classList.remove('animate-pulse'), 500)
      }, 100)
    })
  }

  return (
    <div className="p-4 pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('more')}</h1>
        <p className="text-sm text-gray-600 mt-1">{t('settings')}</p>
      </div>

      {/* Owner Info */}
      {owner && (
        <Card className="mb-4 bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
              <User size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{owner.name}</p>
              <p className="text-sm text-gray-600">+91 {owner.mobile}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Account */}
      <Card className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <User size={20} className="text-primary-600" />
          <h3 className="font-semibold text-gray-900">{t('account')}</h3>
        </div>
        <div className="space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 bg-danger-50 hover:bg-danger-100 rounded-lg text-left touch-manipulation active:scale-95 transition-colors"
          >
            <LogOut size={20} className="text-danger-600" />
            <span className="font-medium text-danger-700">{t('logout')}</span>
          </button>
        </div>
      </Card>

      {/* Language Settings */}
      <Card className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <Globe size={20} className="text-primary-600" />
          <h3 className="font-semibold text-gray-900">{t('language')}</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            data-lang-btn
            onClick={() => handleLanguageChange('en')}
            className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 transition-all duration-300 ${
              language === 'en'
                ? 'border-primary-600 bg-primary-50 text-primary-700 font-semibold shadow-md scale-105'
                : 'border-gray-300 text-gray-700 hover:border-primary-300'
            }`}
          >
            English
          </button>
          <button
            data-lang-btn
            onClick={() => handleLanguageChange('hi')}
            className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 transition-all duration-300 ${
              language === 'hi'
                ? 'border-primary-600 bg-primary-50 text-primary-700 font-semibold shadow-md scale-105'
                : 'border-gray-300 text-gray-700 hover:border-primary-300'
            }`}
          >
            हिंदी
          </button>
        </div>
        {language && (
          <p className="mt-3 text-xs text-center text-gray-500">
            {language === 'en' ? 'Language changed to English' : 'भाषा हिंदी में बदल गई'}
          </p>
        )}
      </Card>

      {/* Data Management */}
      <Card className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <Settings size={20} className="text-primary-600" />
          <h3 className="font-semibold text-gray-900">{t('dataManagement')}</h3>
        </div>
        <div className="space-y-2">
          <button
            onClick={handleExportData}
            className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-left touch-manipulation active:scale-95 transition-colors"
          >
            <Download size={20} className="text-primary-600" />
            <span className="font-medium text-gray-900">{t('exportData')}</span>
          </button>
        </div>
      </Card>

      {/* About */}
      <Card className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <Info size={20} className="text-primary-600" />
          <h3 className="font-semibold text-gray-900">{t('about')}</h3>
        </div>
        <div className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>FleetSaathi</strong> - Smart Cab & Driver Ledger
          </p>
          <p>{t('version')} 1.0.0</p>
          <p className="text-xs text-gray-500 mt-3">
            Manage drivers, rent, expenses & documents – all in one place.
          </p>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-2 border-danger-200">
        <div className="flex items-center gap-3 mb-4">
          <Trash2 size={20} className="text-danger-600" />
          <h3 className="font-semibold text-danger-700">{t('dangerZone')}</h3>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          {t('clearDataWarning')}
        </p>
        <Button variant="danger" fullWidth onClick={handleClearData}>
          {t('clearAllData')}
        </Button>
      </Card>
    </div>
  )
}

export default More

