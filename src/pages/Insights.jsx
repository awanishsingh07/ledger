import React from 'react'
import { useTransactions } from '../hooks/useTransactions'
import { CATEGORIES } from '../data/seed'
import { fmt } from '../utils/helpers'
import { EmptyState, ProgressBar, CategoryTag } from '../components/UI'
import styles from './Insights.module.css'

function InsightCard({ icon, label, value, valueColor, desc, progress, progressColor, delay }) {
  return (
    <div className={`${styles.card} fade-in ${delay || ''}`}>
      <div className={styles.cardIcon}>{icon}</div>
      <div className={styles.cardLabel}>{label}</div>
      <div className={styles.cardValue} style={{ color: valueColor }}>{value}</div>
      {desc && <div className={styles.cardDesc}>{desc}</div>}
      {progress !== undefined && (
        <ProgressBar value={progress} color={progressColor} style={{ marginTop: 8 }} />
      )}
    </div>
  )
}

export default function Insights() {
  const { catSpending, monthly, summary } = useTransactions()
  const { totalIncome, totalExpense, savingsRate } = summary

  const topCat      = catSpending[0]
  const topCatTotal = catSpending.reduce((s, [, v]) => s + v, 0)

  const lastTwo   = monthly.slice(-2)
  const prevMonth = lastTwo[0]
  const curMonth  = lastTwo[1]
  const momChange =
    prevMonth && curMonth && prevMonth.expense > 0
      ? ((curMonth.expense - prevMonth.expense) / prevMonth.expense * 100).toFixed(1)
      : null

  const avgMonthlyExpense =
    monthly.length > 0
      ? monthly.reduce((s, m) => s + m.expense, 0) / monthly.length
      : 0

  const savingsColor =
    savingsRate > 30 ? 'var(--accent)' :
    savingsRate > 15 ? 'var(--amber)'  : 'var(--red)'

  const savingsDesc =
    savingsRate > 30 ? '🟢 Excellent savings habit' :
    savingsRate > 15 ? '🟡 Good — room to improve' :
    savingsRate > 0  ? '🔴 Consider reducing expenses' :
                       '⚠️ Expenses exceed income'

  return (
    <div className={styles.page}>
      <div className={styles.pageTitle}>Insights</div>

      {/* Top metric cards */}
      <div className={styles.cardsGrid}>
        <InsightCard
          icon="🏆"
          label="Top Spending Category"
          value={topCat ? `${CATEGORIES[topCat[0]]?.emoji} ${topCat[0]}` : '—'}
          valueColor={topCat ? CATEGORIES[topCat[0]]?.color : 'var(--text)'}
          desc={topCat ? `${fmt(topCat[1])} · ${Math.round(topCat[1] / topCatTotal * 100)}% of total` : 'No expense data'}
          progress={topCat ? topCat[1] / topCatTotal * 100 : 0}
          progressColor={CATEGORIES[topCat?.[0]]?.color}
          delay="fade-in-1"
        />
        <InsightCard
          icon="💰"
          label="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          valueColor={savingsColor}
          desc={savingsDesc}
          progress={Math.min(savingsRate, 100)}
          progressColor={savingsColor}
          delay="fade-in-2"
        />
        <InsightCard
          icon="📊"
          label="Month-over-Month Expenses"
          value={momChange !== null ? `${momChange > 0 ? '+' : ''}${momChange}%` : '—'}
          valueColor={momChange < 0 ? 'var(--accent)' : 'var(--red)'}
          desc={
            momChange !== null
              ? `${curMonth.key} vs ${prevMonth.key}`
              : 'Need at least 2 months of data'
          }
          delay="fade-in-3"
        />
        <InsightCard
          icon="📅"
          label="Avg Monthly Expense"
          value={fmt(Math.round(avgMonthlyExpense))}
          valueColor="var(--text)"
          desc={`Across ${monthly.length} recorded month${monthly.length !== 1 ? 's' : ''}`}
          delay="fade-in-4"
        />
      </div>

      {/* Category breakdown table */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>Spending by Category</div>
        <div className={styles.tableWrap}>
          {catSpending.length === 0 ? (
            <EmptyState icon="📉" message="No expense data yet" />
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th className={styles.right}>Total Spent</th>
                  <th className={styles.right}>% of Spending</th>
                  <th className={styles.barCol}>Breakdown</th>
                </tr>
              </thead>
              <tbody>
                {catSpending.map(([cat, val]) => (
                  <tr key={cat}>
                    <td>
                      <CategoryTag emoji={CATEGORIES[cat]?.emoji} name={cat} />
                    </td>
                    <td className={styles.right}>
                      <span className={styles.amount} style={{ color: 'var(--red)' }}>
                        {fmt(val)}
                      </span>
                    </td>
                    <td className={`${styles.right} ${styles.pct}`}>
                      {Math.round(val / topCatTotal * 100)}%
                    </td>
                    <td className={styles.barCol}>
                      <ProgressBar
                        value={val / topCatTotal * 100}
                        color={CATEGORIES[cat]?.color || 'var(--accent)'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Monthly summary table */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>Month-by-Month Summary</div>
        <div className={styles.tableWrap}>
          {monthly.length === 0 ? (
            <EmptyState icon="🗓️" message="No monthly data yet" />
          ) : (
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Month</th>
                  <th className={styles.right}>Income</th>
                  <th className={styles.right}>Expenses</th>
                  <th className={styles.right}>Net</th>
                </tr>
              </thead>
              <tbody>
                {[...monthly].reverse().map((m) => {
                  const net = m.income - m.expense
                  return (
                    <tr key={m.key}>
                      <td className={styles.monthLabel}>{m.key}</td>
                      <td className={styles.right}>
                        <span className={styles.amount} style={{ color: 'var(--accent)' }}>
                          {fmt(m.income)}
                        </span>
                      </td>
                      <td className={styles.right}>
                        <span className={styles.amount} style={{ color: 'var(--red)' }}>
                          {fmt(m.expense)}
                        </span>
                      </td>
                      <td className={styles.right}>
                        <span className={styles.amount} style={{ color: net >= 0 ? 'var(--accent)' : 'var(--red)' }}>
                          {net >= 0 ? '+' : ''}{fmt(net)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
