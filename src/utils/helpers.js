// Utility functions

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatDate = (date) => {
  if (!date) return ''
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

export const calculateDaysUntil = (date) => {
  if (!date) return null
  const today = new Date()
  const target = new Date(date)
  const diffTime = target - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export const getStatusColor = (status) => {
  const colors = {
    PAID: 'success',
    PARTIAL: 'warning',
    PENDING: 'danger',
    ACTIVE: 'success',
    INACTIVE: 'secondary',
  }
  return colors[status] || 'default'
}

