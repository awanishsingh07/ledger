import React from 'react'
import { useTransactions } from '../hooks/useTransactions'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../data/seed'
import { fmt } from '../utils/helpers'
import { SummaryCard, EmptyState } from '../components/UI'
import { LineChart, BarChart, DonutChart } from '../components/Charts'
import styles from './Dashboard.module.css'

function ChartCard({ title, legend, children }) {
  return (
    <div className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div className={styles.chartTitle}>{title}</div>
        {legend && (
          <div className={styles.legend}>
            {legend.map((l) => (
              <span key={l.label}>
                <span className={styles.legendDot} style={{ background: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        )}
      </div>
      {children}
    </div>
  )
}

export default function Dashboard() {
  const { summary, monthly, catSpending } = useTransactions()
  const { transactions } = useApp()

  const { totalIncome, totalExpense, balance } = summary

  const catData = catSpending.slice(0, 6).map(([name, value]) => ({
    name,
    value,
    color: CATEGORIES[name]?.color || '#888',
  }))

  const LEGEND = [
    { label: 'Income',   color: '#3dffa0' },
    { label: 'Expenses', color: '#ff5f5f' },
  ]

  return (
    <div className={styles.page}>
      {/* Summary Cards */}
      <div className={styles.summaryGrid}>
        <SummaryCard
          label="Total Balance"
          value={fmt(balance)}
          color="var(--accent)"
          sub={balance >= 0 ? '▲ Positive cash flow' : '▼ Negative cash flow'}
          delay="fade-in-1"
        />
        <SummaryCard
          label="Total Income"
          value={fmt(totalIncome)}
          color="var(--accent)"
          sub="▲ All time"
          delay="fade-in-2"
        />
        <SummaryCard
          label="Total Expenses"
          value={fmt(totalExpense)}
          color="var(--red)"
          sub="▼ All time"
          delay="fade-in-3"
        />
        <SummaryCard
          label="Transactions"
          value={transactions.length}
          color="var(--amber)"
          delay="fade-in-4"
        />
      </div>

      {/* Line + Donut */}
      <div className={`${styles.chartsGrid} fade-in fade-in-2`}>
        <ChartCard title="Income vs Expenses" legend={LEGEND}>
          {monthly.length > 0
            ? <LineChart data={monthly} />
            : <EmptyState icon="📈" message="No data yet" />}
        </ChartCard>

        <ChartCard title="Spending Breakdown">
          {catData.length > 0
            ? <DonutChart data={catData} />
            : <EmptyState icon="🍩" message="No expense data" />}
        </ChartCard>
      </div>

      {/* Bar chart */}
      <ChartCard title="Monthly Comparison" legend={LEGEND} extraClass="fade-in fade-in-3">
        {monthly.length > 0
          ? <BarChart data={monthly} />
          : <EmptyState icon="📊" message="No data yet" />}
      </ChartCard>
    </div>
  )
}
