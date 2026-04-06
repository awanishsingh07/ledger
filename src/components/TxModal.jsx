import React, { useState } from 'react'
import { CATEGORIES } from '../data/seed'
import { Button } from './UI'
import styles from './TxModal.module.css'

export default function TxModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(
    initial || {
      date:     new Date().toISOString().slice(0, 10),
      desc:     '',
      category: 'Food',
      amount:   '',
      type:     'expense',
    }
  )

  const set   = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const valid = form.desc.trim() && Number(form.amount) > 0

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.title}>{initial ? 'Edit Transaction' : 'Add Transaction'}</div>

        <div className={styles.field}>
          <label className={styles.label}>Description</label>
          <input className={styles.input} value={form.desc}
            onChange={(e) => set('desc', e.target.value)}
            placeholder="What was this for?" />
        </div>

        <div className={styles.grid2}>
          <div className={styles.field}>
            <label className={styles.label}>Amount (₹)</label>
            <input className={styles.input} type="number" value={form.amount}
              onChange={(e) => set('amount', e.target.value)} placeholder="0" />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Date</label>
            <input className={styles.input} type="date" value={form.date}
              onChange={(e) => set('date', e.target.value)} />
          </div>
        </div>

        <div className={styles.grid2}>
          <div className={styles.field}>
            <label className={styles.label}>Category</label>
            <select className={styles.select} value={form.category}
              onChange={(e) => set('category', e.target.value)}>
              {Object.keys(CATEGORIES).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Type</label>
            <select className={styles.select} value={form.type}
              onChange={(e) => set('type', e.target.value)}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            disabled={!valid}
            onClick={() => valid && onSave({ ...form, amount: Number(form.amount) })}
          >
            {initial ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </div>
    </div>
  )
}
