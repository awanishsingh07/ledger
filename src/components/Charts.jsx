import React, { useState } from 'react'
import { fmt } from '../utils/helpers'
import styles from './Charts.module.css'

export function LineChart({ data }) {
  const [hover, setHover] = useState(null)
  const W = 600, H = 160, PL = 10, PR = 10, PT = 20, PB = 30
  const iW = W - PL - PR
  const iH = H - PT - PB

  const maxVal = Math.max(...data.flatMap((d) => [d.income, d.expense]), 1)
  const toX = (i) => PL + (i / Math.max(data.length - 1, 1)) * iW
  const toY = (v) => PT + iH - (v / maxVal) * iH

  const linePath = (key) =>
    data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(d[key])}`).join(' ')

  const areaPath = (key) =>
    `${linePath(key)} L ${toX(data.length - 1)} ${H - PB} L ${toX(0)} ${H - PB} Z`

  return (
    <div className={styles.chartWrap}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} style={{ height: 170 }}>
        <defs>
          <linearGradient id="g_income" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#3dffa0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3dffa0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="g_expense" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#ff5f5f" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#ff5f5f" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3].map((i) => (
          <line key={i}
            x1={PL} x2={W - PR}
            y1={PT + (iH / 3) * i} y2={PT + (iH / 3) * i}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1"
          />
        ))}

        <path d={areaPath('income')}  fill="url(#g_income)" />
        <path d={areaPath('expense')} fill="url(#g_expense)" />

        <path d={linePath('income')}  fill="none" stroke="#3dffa0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={linePath('expense')} fill="none" stroke="#ff5f5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {data.map((d, i) => (
          <text key={i} x={toX(i)} y={H - 8}
            textAnchor="middle" fill="rgba(255,255,255,0.3)"
            fontSize="10" fontFamily="DM Mono">
            {d.label}
          </text>
        ))}

        {data.map((d, i) => (
          <g key={i}
            onMouseEnter={() => setHover({ i, d })}
            onMouseLeave={() => setHover(null)}
            style={{ cursor: 'pointer' }}>
            <rect x={toX(i) - 12} y={PT} width={24} height={iH} fill="transparent" />
            {hover?.i === i && (
              <>
                <line x1={toX(i)} x2={toX(i)} y1={PT} y2={H - PB}
                  stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle cx={toX(i)} cy={toY(d.income)}  r="4" fill="#3dffa0" stroke="#0c0f0e" strokeWidth="2" />
                <circle cx={toX(i)} cy={toY(d.expense)} r="4" fill="#ff5f5f" stroke="#0c0f0e" strokeWidth="2" />
              </>
            )}
          </g>
        ))}
      </svg>

      {hover && (
        <div className={styles.tooltip} style={{ left: `${(toX(hover.i) / W) * 100}%`, top: 0 }}>
          <div className={styles.tooltipLabel}>{hover.d.label}</div>
          <div style={{ color: '#3dffa0' }}>↑ {fmt(hover.d.income)}</div>
          <div style={{ color: '#ff5f5f' }}>↓ {fmt(hover.d.expense)}</div>
        </div>
      )}
    </div>
  )
}

export function BarChart({ data }) {
  const [hover, setHover] = useState(null)
  const W = 560, H = 140, PL = 8, PR = 8, PT = 10, PB = 30
  const iW = W - PL - PR
  const iH = H - PT - PB
  const maxVal = Math.max(...data.flatMap((d) => [d.income, d.expense]), 1)
  const groupW = iW / Math.max(data.length, 1)
  const barW = Math.min(groupW * 0.35, 20)
  const toX = (i) => PL + groupW * i + groupW / 2

  return (
    <div className={styles.chartWrap}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} style={{ height: 150 }}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i}
            x1={PL} x2={W - PR}
            y1={PT + (iH / 3) * i} y2={PT + (iH / 3) * i}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1"
          />
        ))}

        {data.map((d, i) => {
          const cx   = toX(i)
          const barHI = (d.income  / maxVal) * iH
          const barHE = (d.expense / maxVal) * iH
          const isHov = hover === i
          return (
            <g key={i}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: 'default' }}>
              <rect x={cx - barW - 2} y={PT + iH - barHI} width={barW} height={barHI}
                fill="#3dffa0" opacity={isHov ? 1 : 0.7} rx="3" />
              <rect x={cx + 2} y={PT + iH - barHE} width={barW} height={barHE}
                fill="#ff5f5f" opacity={isHov ? 1 : 0.7} rx="3" />
              <text x={cx} y={H - 8}
                textAnchor="middle" fill="rgba(255,255,255,0.3)"
                fontSize="10" fontFamily="DM Mono">
                {d.label}
              </text>
            </g>
          )
        })}
      </svg>

      {hover !== null && data[hover] && (
        <div className={styles.tooltip} style={{ left: `${(toX(hover) / W) * 100}%`, top: 4 }}>
          <div className={styles.tooltipLabel}>{data[hover].label}</div>
          <div style={{ color: '#3dffa0' }}>Income: {fmt(data[hover].income)}</div>
          <div style={{ color: '#ff5f5f' }}>Expense: {fmt(data[hover].expense)}</div>
        </div>
      )}
    </div>
  )
}

export function DonutChart({ data }) {
  const [hovered, setHovered] = useState(null)
  const total  = data.reduce((s, d) => s + d.value, 0)
  const R      = 55, cx = 70, cy = 70, strokeW = 22
  const circ   = 2 * Math.PI * R
  let offset   = 0

  const segments = data.map((d) => {
    const frac = d.value / total
    const dash = frac * circ
    const seg  = { ...d, frac, dash, offset }
    offset    += dash
    return seg
  })

  return (
    <div className={styles.donutWrap}>
      <svg viewBox="0 0 140 140" className={styles.donutSvg}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--surface3)" strokeWidth={strokeW} />
        {segments.map((s, i) => (
          <circle key={i} cx={cx} cy={cy} r={R}
            fill="none"
            stroke={s.color}
            strokeWidth={hovered === i ? strokeW + 3 : strokeW}
            strokeDasharray={`${s.dash} ${circ - s.dash}`}
            strokeDashoffset={-(s.offset - circ / 4)}
            style={{ transition: 'stroke-width 0.15s', cursor: 'pointer' }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
        {hovered !== null ? (
          <>
            <text x={cx} y={cy - 6} textAnchor="middle"
              fill={segments[hovered].color} fontSize="11" fontFamily="DM Mono" fontWeight="500">
              {Math.round(segments[hovered].frac * 100)}%
            </text>
            <text x={cx} y={cy + 10} textAnchor="middle"
              fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="DM Mono">
              {segments[hovered].name}
            </text>
          </>
        ) : (
          <text x={cx} y={cy + 5} textAnchor="middle"
            fill="var(--text2)" fontSize="10" fontFamily="DM Mono">
            spending
          </text>
        )}
      </svg>

      <div className={styles.donutLegend}>
        {data.slice(0, 6).map((d, i) => (
          <div key={i} className={styles.donutItem}>
            <div className={styles.donutLeft}>
              <div className={styles.donutSwatch} style={{ background: d.color }} />
              {d.name}
            </div>
            <div className={styles.donutValue}>{fmt(d.value)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
