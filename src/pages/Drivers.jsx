import { useState, useEffect } from 'react'
import { useApp } from '../store/AppContext'
import { format } from 'date-fns'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, User, Phone, Calendar, Car, Edit, Trash2 } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

const Drivers = () => {
  const { drivers, cabs, addDriver, updateDriver, deleteDriver } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingDriver, setEditingDriver] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    type: 'FIXED',
    mobile: '',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: '',
    cabId: '',
    active: true,
  })

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setIsModalOpen(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  const handleOpenModal = (driver = null) => {
    if (driver) {
      setEditingDriver(driver)
      setFormData({
        name: driver.name || '',
        type: driver.type || 'FIXED',
        mobile: driver.mobile || '',
        startDate: driver.startDate || format(new Date(), 'yyyy-MM-dd'),
        endDate: driver.endDate || '',
        cabId: driver.cabId || '',
        active: driver.active !== false,
      })
    } else {
      setEditingDriver(null)
      setFormData({
        name: '',
        type: 'FIXED',
        mobile: '',
        startDate: format(new Date(), 'yyyy-MM-dd'),
        endDate: '',
        cabId: '',
        active: true,
      })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingDriver(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingDriver) {
      updateDriver(editingDriver.id, formData)
    } else {
      addDriver(formData)
    }
    handleCloseModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this driver?')) {
      deleteDriver(id)
    }
  }

  const handleDeactivate = (id) => {
    updateDriver(id, { active: false })
  }

  const getCabNumber = (cabId) => {
    const cab = cabs.find(c => c.id === cabId)
    return cab ? cab.number : 'Not Assigned'
  }

  const activeDrivers = drivers.filter(d => d.active)
  const inactiveDrivers = drivers.filter(d => !d.active)

  return (
    <div className="p-4 pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Drivers</h1>
          <p className="text-sm text-gray-600 mt-1">
            {activeDrivers.length} active, {drivers.length} total
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary-600 text-white p-3 rounded-full shadow-lg touch-manipulation active:scale-95"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Active Drivers */}
      {activeDrivers.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Active Drivers
          </h2>
          <div className="space-y-3">
            {activeDrivers.map((driver) => (
              <Card key={driver.id}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{driver.name}</h3>
                      <Badge variant={driver.type === 'FIXED' ? 'primary' : 'warning'}>
                        {driver.type}
                      </Badge>
                    </div>
                    <div className="space-y-1.5 text-sm text-gray-600">
                      {driver.mobile && (
                        <div className="flex items-center gap-2">
                          <Phone size={14} />
                          <span>{driver.mobile}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>
                          {format(new Date(driver.startDate), 'MMM dd, yyyy')}
                          {driver.endDate && ` - ${format(new Date(driver.endDate), 'MMM dd, yyyy')}`}
                        </span>
                      </div>
                      {driver.cabId && (
                        <div className="flex items-center gap-2">
                          <Car size={14} />
                          <span>{getCabNumber(driver.cabId)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 ml-3">
                    <button
                      onClick={() => handleOpenModal(driver)}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg touch-manipulation active:scale-95"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDeactivate(driver.id)}
                      className="p-2 text-warning-600 hover:bg-warning-50 rounded-lg touch-manipulation active:scale-95"
                    >
                      Deactivate
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Inactive Drivers */}
      {inactiveDrivers.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Inactive Drivers
          </h2>
          <div className="space-y-3">
            {inactiveDrivers.map((driver) => (
              <Card key={driver.id} className="opacity-60">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{driver.name}</h3>
                      <Badge variant="secondary">Inactive</Badge>
                    </div>
                    <div className="space-y-1.5 text-sm text-gray-600">
                      {driver.mobile && (
                        <div className="flex items-center gap-2">
                          <Phone size={14} />
                          <span>{driver.mobile}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>
                          {format(new Date(driver.startDate), 'MMM dd, yyyy')}
                          {driver.endDate && ` - ${format(new Date(driver.endDate), 'MMM dd, yyyy')}`}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(driver.id)}
                    className="p-2 text-danger-600 hover:bg-danger-50 rounded-lg touch-manipulation active:scale-95 ml-3"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {drivers.length === 0 && (
        <Card className="text-center py-12">
          <User size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">No drivers added yet</p>
          <Button onClick={() => handleOpenModal()}>Add First Driver</Button>
        </Card>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingDriver ? 'Edit Driver' : 'Add Driver'}
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Driver Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter driver name"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Driver Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'FIXED' })}
                className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 ${
                  formData.type === 'FIXED'
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                Fixed
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'TEMPORARY' })}
                className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 ${
                  formData.type === 'TEMPORARY'
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                Temporary
              </button>
            </div>
          </div>

          <Input
            label="Mobile Number"
            type="tel"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            placeholder="10-digit mobile number"
          />

          <Input
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            required
          />

          {formData.type === 'TEMPORARY' && (
            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            />
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Assign Cab
            </label>
            <select
              value={formData.cabId}
              onChange={(e) => setFormData({ ...formData, cabId: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
            >
              <option value="">Select Cab</option>
              {cabs.filter(c => c.status === 'ACTIVE').map((cab) => (
                <option key={cab.id} value={cab.id}>
                  {cab.number}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={handleCloseModal}
            >
              Cancel
            </Button>
            <Button type="submit" fullWidth>
              {editingDriver ? 'Update' : 'Add'} Driver
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Drivers

