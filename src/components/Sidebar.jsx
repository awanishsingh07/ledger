import React from 'react'
import styles from './Sidebar.module.css'
import { useApp } from '../context/AppContext'

const NAV = [
  { id: 'dashboard',    label: 'Overview',     icon: '◈' },
  { id: 'transactions', label: 'Transactions', icon: '⇌' },
  { id: 'insights',     label: 'Insights',     icon: '◎' },
]

export default function Sidebar() {
  const { page, setPage, role, setRole } = useApp()

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoDot} />
        Ledger
      </div>

      <div className={styles.navLabel}>Navigation</div>
      <nav>
        {NAV.map((n) => (
          <div
            key={n.id}
            className={`${styles.navItem} ${page === n.id ? styles.active : ''}`}
            onClick={() => setPage(n.id)}
          >
            <span className={styles.navIcon}>{n.icon}</span>
            {n.label}
          </div>
        ))}
      </nav>

      <div className={styles.bottom}>
        <div className={styles.roleSwitcher}>
          <div className={styles.roleLabel}>Active Role</div>
          <select
            className={styles.roleSelect}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <div>
            <span className={`${styles.roleBadge} ${styles[role]}`}>
              {role === 'admin' ? '⚡ Admin' : '👁 Viewer'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}
