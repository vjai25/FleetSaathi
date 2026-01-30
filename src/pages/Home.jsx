import { useApp } from '../store/AppContext'
import { format, isAfter, isBefore, differenceInDays } from 'date-fns'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { AlertTriangle, TrendingUp, Users, Car, DollarSign } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const { drivers, cabs, payments, owner } = useApp()
  const navigate = useNavigate()

  const activeDrivers = drivers.filter(d => d.active)
  const activeCabs = cabs.filter(c => c.status === 'ACTIVE')

  // Calculate today's rent
  const today = new Date()
  const todayPayments = payments.filter(p => p.date === format(today, 'yyyy-MM-dd'))
  const todayReceived = todayPayments.reduce((sum, p) => sum + (p.amountReceived || 0), 0)
  const todayExpected = todayPayments.reduce((sum, p) => sum + (p.expectedAmount || 0), 0)
  const todayPending = todayExpected - todayReceived

  // Calculate total pending
  const allPending = payments.reduce((sum, p) => {
    const pending = (p.expectedAmount || 0) - (p.amountReceived || 0)
    return sum + Math.max(0, pending)
  }, 0)

  // Check document expiry alerts
  const getExpiryStatus = (expiryDate) => {
    if (!expiryDate) return null
    const expiry = new Date(expiryDate)
    const daysUntilExpiry = differenceInDays(expiry, today)
    
    if (daysUntilExpiry < 0) return 'expired'
    if (daysUntilExpiry <= 7) return 'near'
    return 'safe'
  }

  const documentAlerts = []
  cabs.forEach(cab => {
    if (cab.insuranceExpiry) {
      const status = getExpiryStatus(cab.insuranceExpiry)
      if (status === 'expired' || status === 'near') {
        documentAlerts.push({
          type: 'Insurance',
          cabNumber: cab.number,
          expiryDate: cab.insuranceExpiry,
          status,
        })
      }
    }
    if (cab.pucExpiry) {
      const status = getExpiryStatus(cab.pucExpiry)
      if (status === 'expired' || status === 'near') {
        documentAlerts.push({
          type: 'PUC',
          cabNumber: cab.number,
          expiryDate: cab.pucExpiry,
          status,
        })
      }
    }
    if (cab.rcExpiry) {
      const status = getExpiryStatus(cab.rcExpiry)
      if (status === 'expired' || status === 'near') {
        documentAlerts.push({
          type: 'RC',
          cabNumber: cab.number,
          expiryDate: cab.rcExpiry,
          status,
        })
      }
    }
  })

  return (
    <div className="p-4 pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          {owner ? `Welcome, ${owner.name}` : 'FleetSaathi'}
        </h1>
        <p className="text-sm text-gray-600">
          {owner ? 'Your dashboard overview' : 'Manage drivers, rent, expenses & documents'}
        </p>
      </div>

      {/* Today's Rent Card */}
      <Card className="mb-4 bg-gradient-to-br from-primary-500 to-primary-600 text-white">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-primary-100 text-sm mb-1">Today's Rent</p>
            <p className="text-3xl font-bold">₹{todayReceived.toLocaleString()}</p>
            <p className="text-primary-100 text-xs mt-1">
              Expected: ₹{todayExpected.toLocaleString()}
            </p>
          </div>
          <TrendingUp size={32} className="text-primary-200" />
        </div>
        {todayPending > 0 && (
          <div className="mt-3 pt-3 border-t border-primary-400">
            <p className="text-sm text-primary-100">
              Pending: <span className="font-semibold">₹{todayPending.toLocaleString()}</span>
            </p>
          </div>
        )}
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <Card onClick={() => navigate('/payments')} className="text-center">
          <div className="flex items-center justify-center mb-2">
            <DollarSign size={24} className="text-primary-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">₹{allPending.toLocaleString()}</p>
          <p className="text-xs text-gray-600 mt-1">Total Pending</p>
        </Card>

        <Card onClick={() => navigate('/drivers')} className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Users size={24} className="text-secondary-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{activeDrivers.length}</p>
          <p className="text-xs text-gray-600 mt-1">Active Drivers</p>
        </Card>

        <Card onClick={() => navigate('/cabs')} className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Car size={24} className="text-warning-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{activeCabs.length}</p>
          <p className="text-xs text-gray-600 mt-1">Active Cabs</p>
        </Card>

        <Card className="text-center">
          <div className="flex items-center justify-center mb-2">
            <AlertTriangle size={24} className="text-danger-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{documentAlerts.length}</p>
          <p className="text-xs text-gray-600 mt-1">Alerts</p>
        </Card>
      </div>

      {/* Document Alerts */}
      {documentAlerts.length > 0 && (
        <Card className="mb-4 border-l-4 border-l-danger-500">
          <div className="flex items-center mb-3">
            <AlertTriangle size={20} className="text-danger-600 mr-2" />
            <h3 className="font-semibold text-gray-900">Document Alerts</h3>
          </div>
          <div className="space-y-2">
            {documentAlerts.slice(0, 3).map((alert, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{alert.type}</p>
                  <p className="text-xs text-gray-600">{alert.cabNumber}</p>
                </div>
                <Badge
                  variant={alert.status === 'expired' ? 'danger' : 'warning'}
                >
                  {alert.status === 'expired'
                    ? 'Expired'
                    : `Expires ${differenceInDays(new Date(alert.expiryDate), today)}d`}
                </Badge>
              </div>
            ))}
          </div>
          {documentAlerts.length > 3 && (
            <button
              onClick={() => navigate('/cabs')}
              className="mt-3 text-sm text-primary-600 font-medium w-full text-center"
            >
              View All Alerts
            </button>
          )}
        </Card>
      )}

      {/* Recent Activity */}
      <Card>
        <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => navigate('/drivers?action=add')}
            className="p-3 bg-primary-50 text-primary-700 rounded-lg font-medium text-sm touch-manipulation active:scale-95"
          >
            Add Driver
          </button>
          <button
            onClick={() => navigate('/cabs?action=add')}
            className="p-3 bg-secondary-50 text-secondary-700 rounded-lg font-medium text-sm touch-manipulation active:scale-95"
          >
            Add Cab
          </button>
          <button
            onClick={() => navigate('/payments?action=add')}
            className="p-3 bg-warning-50 text-warning-700 rounded-lg font-medium text-sm touch-manipulation active:scale-95"
          >
            Record Payment
          </button>
          <button
            onClick={() => navigate('/expenses?action=add')}
            className="p-3 bg-danger-50 text-danger-700 rounded-lg font-medium text-sm touch-manipulation active:scale-95"
          >
            Add Expense
          </button>
        </div>
      </Card>
    </div>
  )
}

export default Home

