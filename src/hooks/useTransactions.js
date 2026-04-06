import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { groupByMonth, spendingByCategory, calcSummary } from '../utils/helpers'

export function useTransactions() {
  const { transactions } = useApp()

  const summary     = useMemo(() => calcSummary(transactions), [transactions])
  const monthly     = useMemo(() => groupByMonth(transactions), [transactions])
  const catSpending = useMemo(() => spendingByCategory(transactions), [transactions])

  return { transactions, summary, monthly, catSpending }
}
