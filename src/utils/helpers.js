import { MONTHS } from '../data/seed'

export const makeId = () => Math.random().toString(36).slice(2, 9)

export const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN')

export function groupByMonth(txns) {
  const map = {}
  txns.forEach((t) => {
    const m = t.date.slice(0, 7)
    if (!map[m]) map[m] = { income: 0, expense: 0 }
    map[m][t.type] += t.amount
  })
  return Object.entries(map)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([key, v]) => ({
      key,
      label: MONTHS[parseInt(key.slice(5)) - 1],
      income: v.income,
      expense: v.expense,
    }))
}

export function spendingByCategory(txns) {
  const map = {}
  txns
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount
    })
  return Object.entries(map).sort((a, b) => b[1] - a[1])
}

export function calcSummary(txns) {
  const totalIncome  = txns.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpense = txns.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance      = totalIncome - totalExpense
  const savingsRate  = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100) : 0
  return { totalIncome, totalExpense, balance, savingsRate }
}
