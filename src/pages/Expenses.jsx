import { useState, useEffect } from 'react'
import { useApp } from '../store/AppContext'
import { format } from 'date-fns'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { Plus, Receipt, DollarSign, Edit, Trash2 } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'

const Expenses = () => {
  const { expenses, cabs, drivers, addExpense, updateExpense, deleteExpense } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    cabId: '',
    category: '',
    amount: '',
    paidBy: 'OWNER',
    description: '',
    adjustFromRent: false,
  })

  const expenseCategories = [
    'Fuel',
    'Maintenance',
    'Repair',
    'Insurance',
    'Toll',
    'Parking',
    'Fine',
    'Other',
  ]

  useEffect(() => {
    if (searchParams.get('action') === 'add') {
      setIsModalOpen(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  const handleOpenModal = (expense = null) => {
    if (expense) {
      setEditingExpense(expense)
      setFormData({
        date: expense.date || format(new Date(), 'yyyy-MM-dd'),
        cabId: expense.cabId || '',
        category: expense.category || '',
        amount: expense.amount || '',
        paidBy: expense.paidBy || 'OWNER',
        description: expense.description || '',
        adjustFromRent: expense.adjustFromRent || false,
      })
    } else {
      setEditingExpense(null)
      setFormData({
        date: format(new Date(), 'yyyy-MM-dd'),
        cabId: '',
        category: '',
        amount: '',
        paidBy: 'OWNER',
        description: '',
        adjustFromRent: false,
      })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingExpense(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const expense = {
      ...formData,
      amount: parseFloat(formData.amount) || 0,
    }
    
    if (editingExpense) {
      updateExpense(editingExpense.id, expense)
    } else {
      addExpense(expense)
    }
    handleCloseModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      deleteExpense(id)
    }
  }

  const getCabNumber = (cabId) => {
    const cab = cabs.find(c => c.id === cabId)
    return cab ? cab.number : 'N/A'
  }

  const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0)
  const ownerExpenses = expenses
    .filter(e => e.paidBy === 'OWNER')
    .reduce((sum, e) => sum + (e.amount || 0), 0)
  const driverExpenses = expenses
    .filter(e => e.paidBy === 'DRIVER')
    .reduce((sum, e) => sum + (e.amount || 0), 0)

  // Group expenses by date
  const expensesByDate = expenses.reduce((acc, expense) => {
    const date = expense.date
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(expense)
    return acc
  }, {})

  const sortedDates = Object.keys(expensesByDate).sort((a, b) => b.localeCompare(a))

  return (
    <div className="p-4 pb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-600 mt-1">Track all expenses</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-primary-600 text-white p-3 rounded-full shadow-lg touch-manipulation active:scale-95"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <Card className="text-center">
          <p className="text-xs text-gray-600 mb-1">Total</p>
          <p className="text-lg font-bold text-gray-900">₹{totalExpenses.toLocaleString()}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-gray-600 mb-1">Owner</p>
          <p className="text-lg font-bold text-primary-600">₹{ownerExpenses.toLocaleString()}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-gray-600 mb-1">Driver</p>
          <p className="text-lg font-bold text-secondary-600">₹{driverExpenses.toLocaleString()}</p>
        </Card>
      </div>

      {/* Expenses List */}
      {sortedDates.length > 0 ? (
        <div className="space-y-4">
          {sortedDates.map((date) => (
            <div key={date}>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">
                {format(new Date(date), 'MMM dd, yyyy')}
              </h3>
              <div className="space-y-2">
                {expensesByDate[date].map((expense) => (
                  <Card key={expense.id}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{expense.category}</h4>
                          <Badge variant={expense.paidBy === 'OWNER' ? 'primary' : 'success'}>
                            {expense.paidBy === 'OWNER' ? 'Owner' : 'Driver'}
                          </Badge>
                          {expense.adjustFromRent && (
                            <Badge variant="warning">Auto-Adjust</Badge>
                          )}
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <DollarSign size={14} />
                            <span className="font-semibold text-gray-900">
                              ₹{expense.amount?.toLocaleString()}
                            </span>
                          </div>
                          {expense.cabId && (
                            <div className="text-xs text-gray-500">
                              Cab: {getCabNumber(expense.cabId)}
                            </div>
                          )}
                          {expense.description && (
                            <div className="text-xs text-gray-500">{expense.description}</div>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-3">
                        <button
                          onClick={() => handleOpenModal(expense)}
                          className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg touch-manipulation active:scale-95"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(expense.id)}
                          className="p-2 text-danger-600 hover:bg-danger-50 rounded-lg touch-manipulation active:scale-95"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <Receipt size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">No expenses recorded yet</p>
          <Button onClick={() => handleOpenModal()}>Add First Expense</Button>
        </Card>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingExpense ? 'Edit Expense' : 'Add Expense'}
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
              Cab (Optional)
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

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base"
              required
            >
              <option value="">Select Category</option>
              {expenseCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Amount (₹)"
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="0.00"
            required
          />

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Paid By
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paidBy: 'OWNER' })}
                className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 ${
                  formData.paidBy === 'OWNER'
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                Owner
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, paidBy: 'DRIVER' })}
                className={`p-3 rounded-lg border-2 touch-manipulation active:scale-95 ${
                  formData.paidBy === 'DRIVER'
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                Driver
              </button>
            </div>
          </div>

          {formData.paidBy === 'DRIVER' && (
            <div className="mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.adjustFromRent}
                  onChange={(e) =>
                    setFormData({ ...formData, adjustFromRent: e.target.checked })
                  }
                  className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">
                  Auto-adjust from rent
                </span>
              </label>
            </div>
          )}

          <Input
            label="Description (Optional)"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
              {editingExpense ? 'Update' : 'Add'} Expense
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Expenses

