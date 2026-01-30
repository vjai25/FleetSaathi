import { useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'

const Layout = ({ children }) => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <main className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative pb-24 safe-area-bottom">
        <div className="pb-6">
          {children}
        </div>
      </main>
      <BottomNav currentPath={location.pathname} />
    </div>
  )
}

export default Layout

