import React from 'react'
import styles from './UI.module.css'

export function Button({ variant = 'ghost', children, onClick, disabled, style }) {
  return (
    <button
      className={`${styles.btn} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  )
}

export function SummaryCard({ label, value, color, sub, delay = '' }) {
  return (
    <div className={`${styles.card} fade-in ${delay}`}>
      <div className={styles.cardBar} style={{ background: color }} />
      <div className={styles.cardLabel}>{label}</div>
      <div className={styles.cardValue} style={{ color }}>{value}</div>
      {sub && <div className={styles.cardSub} style={{ color }}>{sub}</div>}
    </div>
  )
}

export function EmptyState({ icon, message }) {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>{icon}</div>
      {message}
    </div>
  )
}

export function ProgressBar({ value, color, style }) {
  return (
    <div className={styles.progressBar} style={style}>
      <div
        className={styles.progressFill}
        style={{ width: `${Math.min(value, 100)}%`, background: color }}
      />
    </div>
  )
}

export function TypePill({ type }) {
  return (
    <span className={`${styles.typePill} ${styles[`type_${type}`]}`}>{type}</span>
  )
}

export function CategoryTag({ emoji, name }) {
  return (
    <span className={styles.catTag}>
      {emoji} {name}
    </span>
  )
}

export function IconButton({ onClick, title, danger, children }) {
  return (
    <button
      className={`${styles.iconBtn} ${danger ? styles.danger : ''}`}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  )
}
