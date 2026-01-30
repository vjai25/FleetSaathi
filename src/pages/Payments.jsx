import { useState, useEffect } from 'react'
import { useApp } from '../store/AppContext'
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, Calendar, DollarSign, ChevronLeft, ChevronRight } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

const Payments = () => {
  const { payments, cabs, drivers, addPayment, updatePayment } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    cabId: '',
    driverId: '',
    amountReceived: '',
    expectedAmount: '',
    status: 'PAID',
    remark: '',
  })

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setIsModalOpen(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  const handleOpenModal = (date = null, cabId = null) => {
    const paymentDate = date || format(new Date(), 'yyyy-MM-dd')
    setFormData({
      date: paymentDate,
      cabId: cabId || '',
      driverId: '',
      amountReceived: '',
      expectedAmount: '',
      status: 'PAID',
      remark: '',
    })
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payment = {
      ...formData,
      amountReceived: parseFloat(formData.amountReceived) || 0,
      expectedAmount: parseFloat(formData.expectedAmount) || 0,
    }
    
    // Auto-calculate status
    if (payment.amountReceived >= payment.expectedAmount) {
      payment.status = 'PAID'
    } else if (payment.amountReceived > 0) {
      payment.status = 'PARTIAL'
    } else {
      payment.status = 'PENDING'
    }

    addPayment(payment)
    handleCloseModal()
  }

  const getCabNumber = (cabId) => {
    const cab = cabs.find(c => c.id === cabId)
    return cab ? cab.number : 'N/A'
  }

  const getDriverName = (driverId) => {
    const driver = drivers.find(d => d.id === driverId)
    return driver ? driver.name : 'N/A'
  }

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getPaymentsForDate = (date) => {
    return payments.filter(p => p.date === format(date, 'yyyy-MM-dd'))
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(currentDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  const getDateStatus = (date) => {
    const dayPayments = getPaymentsForDate(date)
    if (dayPayments.length === 0) return 'no-payment'
    
    const totalExpected = dayPayments.reduce((sum, p) => sum + (p.expectedAmount || 0), 0)
    const totalReceived = dayPayments.reduce((sum, p) => sum + (p.amountReceived || 0), 0)
    
    if (totalReceived >= totalExpected) return 'paid'
    if (totalReceived > 0) return 'partial'
    return 'pending'
  }

  return (
    <div className="p-4 pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-sm text-gray-600 mt-1">Track daily payments</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary-600 text-white p-3 rounded-full shadow-lg touch-manipulation active:scale-95"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Calendar View */}
      <Card className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg touch-manipulation active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="font-semibold text-gray-900">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 hover:bg-gray-100 rounded-lg touch-manipulation active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-gray-600 py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {daysInMonth.map((date) => {
            const status = getDateStatus(date)
            const isToday = isSameDay(date, new Date())
            const isSelected = selectedDate === format(date, 'yyyy-MM-dd')
            
            return (
              <button
                key={date.toISOString()}
                onClick={() => {
                  setSelectedDate(format(date, 'yyyy-MM-dd'))
                  handleOpenModal(format(date, 'yyyy-MM-dd'))
                }}
                className={`
                  aspect-square rounded-lg text-sm font-medium touch-manipulation active:scale-95
                  ${isToday ? 'ring-2 ring-primary-500' : ''}
                  ${isSelected ? 'bg-primary-100 text-primary-700' : ''}
                  ${
                    status === 'paid'
                      ? 'bg-secondary-100 text-secondary-700'
                      : status === 'partial'
                      ? 'bg-warning-100 text-warning-700'
                      : status === 'pending'
                      ? 'bg-danger-100 text-danger-700'
                      : 'bg-gray-50 text-gray-600'
                  }
                `}
              >
                {format(date, 'd')}
              </button>
            )
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-100 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-secondary-100"></div>
            <span>Paid</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-warning-100"></div>
            <span>Partial</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-danger-100"></div>
            <span>Pending</span>
          </div>
        </div>
      </Card>

      {/* Selected Date Payments */}
      {selectedDate && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Payments for {format(parseISO(selectedDate), 'MMM dd, yyyy')}
          </h3>
          {getPaymentsForDate(parseISO(selectedDate)).length > 0 ? (
            <div className="space-y-2">
              {getPaymentsForDate(parseISO(selectedDate)).map((payment) => (
                <Card key={payment.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-gray-900">
                          {getCabNumber(payment.cabId)}
                        </h4>
                        <Badge
                          variant={
                            payment.status === 'PAID'
                              ? 'success'
                              : payment.status === 'PARTIAL'
                              ? 'warning'
                              : 'danger'
                          }
                        >
                          {payment.status}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <DollarSign size={14} />
                          <span>
                            ₹{payment.amountReceived?.toLocaleString()} / ₹
                            {payment.expectedAmount?.toLocaleString()}
                          </span>
                        </div>
                        {payment.driverId && (
                          <div className="text-xs text-gray-500">
                            Driver: {getDriverName(payment.driverId)}
                          </div>
                        )}
                        {payment.remark && (
                          <div className="text-xs text-gray-500">{payment.remark}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-8">
              <Calendar size={32} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">No payments recorded</p>
              <Button
                size="sm"
                className="mt-3"
                onClick={() => handleOpenModal(selectedDate)}
              >
                Add Payment
              </Button>
            </Card>
          )}
        </div>
      )}

      {/* Add Payment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Record Payment"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Cab
            </label>
            <select
              value={formData.cabId}
              onChange={(e) => setFormData({ ...formData, cabId: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
              required
            >
              <option value="">Select Cab</option>
              {cabs.filter(c => c.status === 'ACTIVE').map((cab) => (
                <option key={cab.id} value={cab.id}>
                  {cab.number}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Driver (Optional)
            </label>
            <select
              value={formData.driverId}
              onChange={(e) => setFormData({ ...formData, driverId: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
            >
              <option value="">Select Driver</option>
              {drivers.filter(d => d.active).map((driver) => (
                <option key={driver.id} value={driver.id}>
                  {driver.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Expected Amount (₹)"
            type="number"
            step="0.01"
            value={formData.expectedAmount}
            onChange={(e) => setFormData({ ...formData, expectedAmount: e.target.value })}
            placeholder="0.00"
            required
          />

          <Input
            label="Amount Received (₹)"
            type="number"
            step="0.01"
            value={formData.amountReceived}
            onChange={(e) => setFormData({ ...formData, amountReceived: e.target.value })}
            placeholder="0.00"
            required
          />

          <Input
            label="Remark (Optional)"
            value={formData.remark}
            onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
            placeholder="Add any notes"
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
              Record Payment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Payments

