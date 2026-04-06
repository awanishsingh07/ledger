import React from 'react'
import styles from './Topbar.module.css'
import { useApp } from '../context/AppContext'
import { useTransactions } from '../hooks/useTransactions'
import { fmt } from '../utils/helpers'

const NAV = [
  { id: 'dashboard',    icon: '◈' },
  { id: 'transactions', icon: '⇌' },
  { id: 'insights',     icon: '◎' },
]

const PAGE_TITLES = {
  dashboard:    'Overview',
  transactions: 'Transactions',
  insights:     'Insights & Analysis',
}

export default function Topbar() {
  const { page, setPage, role, setRole } = useApp()
  const { transactions, summary } = useTransactions()

  return (
    <header className={styles.topbar}>
      <div>
        <div className={styles.title}>{PAGE_TITLES[page]}</div>
        <div className={styles.meta}>
          Balance: {fmt(summary.balance)} · {transactions.length} transactions
        </div>
      </div>

      <div className={styles.right}>
        {/* Mobile role switcher */}
        <select
          className={styles.mobileRole}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        {/* Mobile tab nav */}
        <div className={styles.tabs}>
          {NAV.map((n) => (
            <button
              key={n.id}
              className={`${styles.tab} ${page === n.id ? styles.active : ''}`}
              onClick={() => setPage(n.id)}
            >
              {n.icon}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
