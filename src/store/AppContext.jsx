import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [drivers, setDrivers] = useState([])
  const [cabs, setCabs] = useState([])
  const [payments, setPayments] = useState([])
  const [expenses, setExpenses] = useState([])
  const [language, setLanguage] = useState('en')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [owner, setOwner] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedDrivers = localStorage.getItem('fleetsaathi_drivers')
    const savedCabs = localStorage.getItem('fleetsaathi_cabs')
    const savedPayments = localStorage.getItem('fleetsaathi_payments')
    const savedExpenses = localStorage.getItem('fleetsaathi_expenses')
    const savedLanguage = localStorage.getItem('fleetsaathi_language')
    const savedAuth = localStorage.getItem('fleetsaathi_auth')
    const savedOwner = localStorage.getItem('fleetsaathi_owner')

    if (savedDrivers) setDrivers(JSON.parse(savedDrivers))
    if (savedCabs) setCabs(JSON.parse(savedCabs))
    if (savedPayments) setPayments(JSON.parse(savedPayments))
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses))
    if (savedLanguage) setLanguage(savedLanguage)
    
    // Check authentication - must have both auth flag and owner data
    if (savedAuth === 'true' && savedOwner) {
      try {
        const ownerData = JSON.parse(savedOwner)
        if (ownerData && ownerData.name && ownerData.mobile) {
          setIsAuthenticated(true)
          setOwner(ownerData)
        } else {
          // Invalid owner data, clear auth
          setIsAuthenticated(false)
          setOwner(null)
          localStorage.removeItem('fleetsaathi_auth')
          localStorage.removeItem('fleetsaathi_owner')
        }
      } catch (error) {
        // Invalid owner data, clear auth
        setIsAuthenticated(false)
        setOwner(null)
        localStorage.removeItem('fleetsaathi_auth')
        localStorage.removeItem('fleetsaathi_owner')
      }
    } else {
      // Ensure not authenticated if no valid auth
      setIsAuthenticated(false)
      setOwner(null)
      // Clear any invalid auth data
      if (savedAuth === 'true' || savedOwner) {
        localStorage.removeItem('fleetsaathi_auth')
        localStorage.removeItem('fleetsaathi_owner')
      }
    }
    
    setIsLoading(false)
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('fleetsaathi_drivers', JSON.stringify(drivers))
  }, [drivers])

  useEffect(() => {
    localStorage.setItem('fleetsaathi_cabs', JSON.stringify(cabs))
  }, [cabs])

  useEffect(() => {
    localStorage.setItem('fleetsaathi_payments', JSON.stringify(payments))
  }, [payments])

  useEffect(() => {
    localStorage.setItem('fleetsaathi_expenses', JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem('fleetsaathi_language', language)
  }, [language])

  const addDriver = (driver) => {
    const newDriver = {
      ...driver,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setDrivers([...drivers, newDriver])
    return newDriver
  }

  const updateDriver = (id, updates) => {
    setDrivers(drivers.map(d => d.id === id ? { ...d, ...updates } : d))
  }

  const deleteDriver = (id) => {
    setDrivers(drivers.filter(d => d.id !== id))
  }

  const addCab = (cab) => {
    const newCab = {
      ...cab,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setCabs([...cabs, newCab])
    return newCab
  }

  const updateCab = (id, updates) => {
    setCabs(cabs.map(c => c.id === id ? { ...c, ...updates } : c))
  }

  const deleteCab = (id) => {
    setCabs(cabs.filter(c => c.id !== id))
  }

  const addPayment = (payment) => {
    const newPayment = {
      ...payment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setPayments([...payments, newPayment])
    return newPayment
  }

  const updatePayment = (id, updates) => {
    setPayments(payments.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  const deletePayment = (id) => {
    setPayments(payments.filter(p => p.id !== id))
  }

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setExpenses([...expenses, newExpense])
    return newExpense
  }

  const updateExpense = (id, updates) => {
    setExpenses(expenses.map(e => e.id === id ? { ...e, ...updates } : e))
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id))
  }

  const login = (ownerData) => {
    setOwner(ownerData)
    setIsAuthenticated(true)
    localStorage.setItem('fleetsaathi_auth', 'true')
    localStorage.setItem('fleetsaathi_owner', JSON.stringify(ownerData))
  }

  const logout = () => {
    setOwner(null)
    setIsAuthenticated(false)
    localStorage.removeItem('fleetsaathi_auth')
    localStorage.removeItem('fleetsaathi_owner')
  }

  const value = {
    drivers,
    cabs,
    payments,
    expenses,
    language,
    setLanguage,
    isAuthenticated,
    owner,
    isLoading,
    login,
    logout,
    addDriver,
    updateDriver,
    deleteDriver,
    addCab,
    updateCab,
    deleteCab,
    addPayment,
    updatePayment,
    deletePayment,
    addExpense,
    updateExpense,
    deleteExpense,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

