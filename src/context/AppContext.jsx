import React, { createContext, useContext, useState, useEffect } from 'react'
import { SEED_TRANSACTIONS } from '../data/seed'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('ledger_txns')
      return saved ? JSON.parse(saved) : SEED_TRANSACTIONS
    } catch {
      return SEED_TRANSACTIONS
    }
  })

  const [role, setRole] = useState('admin') // 'admin' | 'viewer'
  const [page, setPage] = useState('dashboard')

  useEffect(() => {
    try {
      localStorage.setItem('ledger_txns', JSON.stringify(transactions))
    } catch {}
  }, [transactions])

  const addTransaction    = (tx) => setTransactions((prev) => [tx, ...prev])
  const updateTransaction = (tx) => setTransactions((prev) => prev.map((t) => (t.id === tx.id ? tx : t)))
  const deleteTransaction = (id) => setTransactions((prev) => prev.filter((t) => t.id !== id))

  return (
    <AppContext.Provider value={{
      transactions, role, setRole,
      page, setPage,
      addTransaction, updateTransaction, deleteTransaction,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
