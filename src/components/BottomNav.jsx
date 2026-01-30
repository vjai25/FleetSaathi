import { Link } from 'react-router-dom'
import { Home, Car, Users, DollarSign, Receipt, MoreHorizontal } from 'lucide-react'
import { useTranslation } from '../hooks/useTranslation'

const BottomNav = ({ currentPath }) => {
  const { t } = useTranslation()
  
  const navItems = [
    { path: '/', icon: Home, labelKey: 'home', color: 'primary' },
    { path: '/cabs', icon: Car, labelKey: 'cabs', color: 'secondary' },
    { path: '/drivers', icon: Users, labelKey: 'drivers', color: 'warning' },
    { path: '/payments', icon: DollarSign, labelKey: 'payments', color: 'primary' },
    { path: '/expenses', icon: Receipt, labelKey: 'expenses', color: 'danger' },
    { path: '/more', icon: MoreHorizontal, labelKey: 'more', color: 'primary' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="max-w-md mx-auto">
        {/* Glass morphism effect */}
        <div className="bg-white/95 backdrop-blur-lg border-t border-gray-200/50 shadow-2xl">
          <div className="flex justify-around items-center h-20 px-2">
            {navItems.map(({ path, icon: Icon, labelKey, color }) => {
            const label = t(labelKey)
              const isActive = currentPath === path
              return (
                <Link
                  key={path}
                  to={path}
                  className={`
                    flex flex-col items-center justify-center flex-1 h-full
                    touch-manipulation relative transition-all duration-300
                    ${isActive ? 'transform scale-105' : 'transform scale-100'}
                  `}
                >
                  {/* Active indicator background */}
                  {isActive && (
                    <div 
                      className={`
                        absolute inset-0 rounded-t-2xl transition-all duration-300
                        ${color === 'primary' ? 'bg-primary-50' : ''}
                        ${color === 'secondary' ? 'bg-secondary-50' : ''}
                        ${color === 'warning' ? 'bg-warning-50' : ''}
                        ${color === 'danger' ? 'bg-danger-50' : ''}
                      `}
                      style={{
                        animation: 'slideUp 0.3s ease-out',
                      }}
                    />
                  )}
                  
                  {/* Icon container */}
                  <div className={`
                    relative z-10 p-2 rounded-xl transition-all duration-300
                    ${isActive 
                      ? `${color === 'primary' ? 'bg-primary-600 text-white' : ''}
                         ${color === 'secondary' ? 'bg-secondary-600 text-white' : ''}
                         ${color === 'warning' ? 'bg-warning-600 text-white' : ''}
                         ${color === 'danger' ? 'bg-danger-600 text-white' : ''}
                         shadow-lg transform scale-110` 
                      : 'bg-transparent text-gray-500 hover:text-gray-700'
                    }
                  `}>
                    <Icon
                      size={22}
                      className={`
                        transition-all duration-300
                        ${isActive ? 'animate-bounce-subtle' : ''}
                      `}
                    />
                  </div>
                  
                  {/* Label */}
                  <span 
                    className={`
                      text-xs mt-1 relative z-10 transition-all duration-300
                      ${isActive 
                        ? `${color === 'primary' ? 'text-primary-700 font-bold' : ''}
                           ${color === 'secondary' ? 'text-secondary-700 font-bold' : ''}
                           ${color === 'warning' ? 'text-warning-700 font-bold' : ''}
                           ${color === 'danger' ? 'text-danger-700 font-bold' : ''}` 
                        : 'text-gray-500 font-medium'
                      }
                    `}
                  >
                    {label}
                  </span>
                  
                  {/* Active dot indicator */}
                  {isActive && (
                    <div 
                      className={`
                        absolute bottom-1 w-1.5 h-1.5 rounded-full transition-all duration-300
                        ${color === 'primary' ? 'bg-primary-600' : ''}
                        ${color === 'secondary' ? 'bg-secondary-600' : ''}
                        ${color === 'warning' ? 'bg-warning-600' : ''}
                        ${color === 'danger' ? 'bg-danger-600' : ''}
                      `}
                      style={{
                        animation: 'fadeIn 0.3s ease-out',
                      }}
                    />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default BottomNav

