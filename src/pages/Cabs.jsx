import { useState, useEffect } from 'react'
import { useApp } from '../store/AppContext'
import { format, differenceInDays } from 'date-fns'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, Car, AlertCircle, CheckCircle, Edit, Trash2 } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

const Cabs = () => {
  const { cabs, addCab, updateCab, deleteCab } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCab, setEditingCab] = useState(null)
  const [formData, setFormData] = useState({
    number: '',
    status: 'ACTIVE',
    insuranceExpiry: '',
    pucExpiry: '',
    rcExpiry: '',
  })

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setIsModalOpen(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  const handleOpenModal = (cab = null) => {
    if (cab) {
      setEditingCab(cab)
      setFormData({
        number: cab.number || '',
        status: cab.status || 'ACTIVE',
        insuranceExpiry: cab.insuranceExpiry || '',
        pucExpiry: cab.pucExpiry || '',
        rcExpiry: cab.rcExpiry || '',
      })
    } else {
      setEditingCab(null)
      setFormData({
        number: '',
        status: 'ACTIVE',
        insuranceExpiry: '',
        pucExpiry: '',
        rcExpiry: '',
      })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingCab(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingCab) {
      updateCab(editingCab.id, formData)
    } else {
      addCab(formData)
    }
    handleCloseModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this cab?')) {
      deleteCab(id)
    }
  }

  const getExpiryStatus = (expiryDate) => {
    if (!expiryDate) return null
    const today = new Date()
    const expiry = new Date(expiryDate)
    const daysUntilExpiry = differenceInDays(expiry, today)
    
    if (daysUntilExpiry < 0) return { status: 'expired', days: Math.abs(daysUntilExpiry) }
    if (daysUntilExpiry <= 7) return { status: 'near', days: daysUntilExpiry }
    return { status: 'safe', days: daysUntilExpiry }
  }

  const activeCabs = cabs.filter(c => c.status === 'ACTIVE')
  const inactiveCabs = cabs.filter(c => c.status === 'INACTIVE')

  return (
    <div className="p-4 pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cabs</h1>
          <p className="text-sm text-gray-600 mt-1">
            {activeCabs.length} active, {cabs.length} total
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary-600 text-white p-3 rounded-full shadow-lg touch-manipulation active:scale-95"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Active Cabs */}
      {activeCabs.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Active Cabs
          </h2>
          <div className="space-y-3">
            {activeCabs.map((cab) => {
              const insuranceStatus = getExpiryStatus(cab.insuranceExpiry)
              const pucStatus = getExpiryStatus(cab.pucExpiry)
              const rcStatus = getExpiryStatus(cab.rcExpiry)

              return (
                <Card key={cab.id}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Car size={20} className="text-primary-600" />
                        <h3 className="font-bold text-lg text-gray-900">{cab.number}</h3>
                        <Badge variant="success">Active</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenModal(cab)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg touch-manipulation active:scale-95"
                      >
                        <Edit size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Document Status */}
                  <div className="space-y-2 pt-3 border-t border-gray-100">
                    {cab.insuranceExpiry && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Insurance</span>
                        {insuranceStatus ? (
                          <div className="flex items-center gap-2">
                            {insuranceStatus.status === 'expired' && (
                              <>
                                <AlertCircle size={14} className="text-danger-600" />
                                <Badge variant="danger">Expired</Badge>
                              </>
                            )}
                            {insuranceStatus.status === 'near' && (
                              <>
                                <AlertCircle size={14} className="text-warning-600" />
                                <Badge variant="warning">{insuranceStatus.days}d left</Badge>
                              </>
                            )}
                            {insuranceStatus.status === 'safe' && (
                              <>
                                <CheckCircle size={14} className="text-secondary-600" />
                                <Badge variant="success">{insuranceStatus.days}d left</Badge>
                              </>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-500">
                            {format(new Date(cab.insuranceExpiry), 'MMM dd, yyyy')}
                          </span>
                        )}
                      </div>
                    )}

                    {cab.pucExpiry && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">PUC</span>
                        {pucStatus ? (
                          <div className="flex items-center gap-2">
                            {pucStatus.status === 'expired' && (
                              <>
                                <AlertCircle size={14} className="text-danger-600" />
                                <Badge variant="danger">Expired</Badge>
                              </>
                            )}
                            {pucStatus.status === 'near' && (
                              <>
                                <AlertCircle size={14} className="text-warning-600" />
                                <Badge variant="warning">{pucStatus.days}d left</Badge>
                              </>
                            )}
                            {pucStatus.status === 'safe' && (
                              <>
                                <CheckCircle size={14} className="text-secondary-600" />
                                <Badge variant="success">{pucStatus.days}d left</Badge>
                              </>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-500">
                            {format(new Date(cab.pucExpiry), 'MMM dd, yyyy')}
                          </span>
                        )}
                      </div>
                    )}

                    {cab.rcExpiry && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">RC</span>
                        {rcStatus ? (
                          <div className="flex items-center gap-2">
                            {rcStatus.status === 'expired' && (
                              <>
                                <AlertCircle size={14} className="text-danger-600" />
                                <Badge variant="danger">Expired</Badge>
                              </>
                            )}
                            {rcStatus.status === 'near' && (
                              <>
                                <AlertCircle size={14} className="text-warning-600" />
                                <Badge variant="warning">{rcStatus.days}d left</Badge>
                              </>
                            )}
                            {rcStatus.status === 'safe' && (
                              <>
                                <CheckCircle size={14} className="text-secondary-600" />
                                <Badge variant="success">{rcStatus.days}d left</Badge>
                              </>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-500">
                            {format(new Date(cab.rcExpiry), 'MMM dd, yyyy')}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Inactive Cabs */}
      {inactiveCabs.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Inactive Cabs
          </h2>
          <div className="space-y-3">
            {inactiveCabs.map((cab) => (
              <Card key={cab.id} className="opacity-60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Car size={20} className="text-gray-400" />
                    <h3 className="font-bold text-lg text-gray-900">{cab.number}</h3>
                    <Badge variant="secondary">Inactive</Badge>
                  </div>
                  <button
                    onClick={() => handleDelete(cab.id)}
                    className="p-2 text-danger-600 hover:bg-danger-50 rounded-lg touch-manipulation active:scale-95"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {cabs.length === 0 && (
        <Card className="text-center py-12">
          <Car size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">No cabs added yet</p>
          <Button onClick={() => handleOpenModal()}>Add First Cab</Button>
        </Card>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingCab ? 'Edit Cab' : 'Add Cab'}
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Cab Number"
            value={formData.number}
            onChange={(e) => setFormData({ ...formData, number: e.target.value.toUpperCase() })}
            placeholder="e.g., MH-01-AB-1234"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Status
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'ACTIVE' })}
                className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 ${
                  formData.status === 'ACTIVE'
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                Active
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'INACTIVE' })}
                className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 ${
                  formData.status === 'INACTIVE'
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                Inactive
              </button>
            </div>
          </div>

          <Input
            label="Insurance Expiry"
            type="date"
            value={formData.insuranceExpiry}
            onChange={(e) => setFormData({ ...formData, insuranceExpiry: e.target.value })}
          />

          <Input
            label="PUC Expiry"
            type="date"
            value={formData.pucExpiry}
            onChange={(e) => setFormData({ ...formData, pucExpiry: e.target.value })}
          />

          <Input
            label="RC Expiry"
            type="date"
            value={formData.rcExpiry}
            onChange={(e) => setFormData({ ...formData, rcExpiry: e.target.value })}
          />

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
              {editingCab ? 'Update' : 'Add'} Cab
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Cabs

