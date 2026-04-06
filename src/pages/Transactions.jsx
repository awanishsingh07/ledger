import React, { useState, useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { useTransactions } from '../hooks/useTransactions'
import { CATEGORIES } from '../data/seed'
import { fmt, makeId } from '../utils/helpers'
import { Button, EmptyState, TypePill, CategoryTag, IconButton } from '../components/UI'
import TxModal from '../components/TxModal'
import styles from './Transactions.module.css'

export default function Transactions() {
  const { role, addTransaction, updateTransaction, deleteTransaction } = useApp()
  const { transactions } = useTransactions()

  const [search,     setSearch]     = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterCat,  setFilterCat]  = useState('all')
  const [sortKey,    setSortKey]    = useState('date')
  const [sortDir,    setSortDir]    = useState('desc')
  const [modal,      setModal]      = useState(null)   // null | 'add' | tx object
  const [deleteId,   setDeleteId]   = useState(null)

  const isAdmin = role === 'admin'

  const filtered = useMemo(() => {
    let r = [...transactions]
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter((t) =>
        t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      )
    }
    if (filterType !== 'all') r = r.filter((t) => t.type === filterType)
    if (filterCat  !== 'all') r = r.filter((t) => t.category === filterCat)

    r.sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey]
      if (sortKey === 'amount') { av = +av; bv = +bv }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ?  1 : -1
      return 0
    })
    return r
  }, [transactions, search, filterType, filterCat, sortKey, sortDir])

  const handleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('desc') }
  }

  const handleSave = (form) => {
    if (modal === 'add') {
      addTransaction({ ...form, id: makeId() })
    } else {
      updateTransaction({ ...modal, ...form })
    }
    setModal(null)
  }

  const handleDelete = (id) => {
    deleteTransaction(id)
    setDeleteId(null)
  }

  const exportCSV = () => {
    const rows = [['Date', 'Description', 'Category', 'Type', 'Amount']]
    filtered.forEach((t) => rows.push([t.date, t.desc, t.category, t.type, t.amount]))
    const csv = rows.map((r) => r.join(',')).join('\n')
    const a   = document.createElement('a')
    a.href    = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
    a.download = 'transactions.csv'
    a.click()
  }

  const SortIcon = ({ k }) =>
    sortKey === k
      ? <span className={styles.sortIcon}>{sortDir === 'asc' ? '↑' : '↓'}</span>
      : null

  const cats = [...new Set(transactions.map((t) => t.category))].sort()

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className={styles.pageTitle}>Transactions</div>
        <div className={styles.headerActions}>
          <Button variant="ghost" onClick={exportCSV} style={{ fontSize: 12 }}>
            ↓ Export CSV
          </Button>
          {isAdmin && (
            <Button variant="primary" onClick={() => setModal('add')}>
              + Add
            </Button>
          )}
        </div>
      </div>

      {/* Filter bar */}
      <div className={styles.filterBar}>
        <input
          className={styles.searchInput}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍  Search transactions…"
        />
        <select className={styles.filterSelect} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className={styles.filterSelect} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="all">All categories</option>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className={`${styles.tableWrap} fade-in`}>
        {filtered.length === 0 ? (
          <EmptyState icon="📭" message="No transactions match your filters" />
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={sortKey === 'date' ? styles.sorted : ''} onClick={() => handleSort('date')}>
                  Date <SortIcon k="date" />
                </th>
                <th>Description</th>
                <th>Category</th>
                <th className={sortKey === 'type' ? styles.sorted : ''} onClick={() => handleSort('type')}>
                  Type <SortIcon k="type" />
                </th>
                <th
                  className={`${styles.right} ${sortKey === 'amount' ? styles.sorted : ''}`}
                  onClick={() => handleSort('amount')}
                >
                  Amount <SortIcon k="amount" />
                </th>
                {isAdmin && <th style={{ width: 70 }} />}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td><span className={styles.date}>{t.date}</span></td>
                  <td><span className={styles.note}>{t.desc}</span></td>
                  <td>
                    <CategoryTag
                      emoji={CATEGORIES[t.category]?.emoji}
                      name={t.category}
                    />
                  </td>
                  <td><TypePill type={t.type} /></td>
                  <td className={styles.right}>
                    <span
                      className={styles.amount}
                      style={{ color: t.type === 'income' ? 'var(--accent)' : 'var(--red)' }}
                    >
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      <div className={styles.rowActions}>
                        <IconButton title="Edit" onClick={() => setModal(t)}>✏️</IconButton>
                        <IconButton title="Delete" danger onClick={() => setDeleteId(t.id)}>🗑️</IconButton>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {filtered.length > 0 && (
        <div className={styles.recordCount}>
          {filtered.length} record{filtered.length !== 1 ? 's' : ''} shown
        </div>
      )}

      {/* Add / Edit modal */}
      {(modal === 'add' || (modal && modal.id)) && (
        <TxModal
          initial={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      {/* Delete confirm modal */}
      {deleteId && (
        <div className={styles.overlay} onClick={() => setDeleteId(null)}>
          <div className={styles.confirmModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.confirmTitle}>Delete Transaction?</div>
            <p className={styles.confirmText}>
              This action cannot be undone. The transaction will be permanently removed.
            </p>
            <div className={styles.confirmActions}>
              <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancel</Button>
              <Button variant="danger" onClick={() => handleDelete(deleteId)}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
