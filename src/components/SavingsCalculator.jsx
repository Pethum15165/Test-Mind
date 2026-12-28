import { useState } from 'react'

const RATE = 0.05 / 12
const money = (n) => '$' + Math.round(n).toLocaleString('en-US')

export default function SavingsCalculator() {
  const [monthly, setMonthly] = useState(100)
  const [years, setYears] = useState(10)
  const months = years * 12
  const total = (monthly * (Math.pow(1 + RATE, months) - 1)) / RATE

  return (
    <div className="card calc">
      <h3>Try it: what could you save?</h3>
      <label htmlFor="monthly">Each month <output>{money(monthly)}</output></label>
      <input id="monthly" type="range" min="10" max="1000" step="10" value={monthly}
        onChange={(e) => setMonthly(Number(e.target.value))} />
      <label htmlFor="years">For <output>{years} {years === 1 ? 'year' : 'years'}</output></label>
      <input id="years" type="range" min="1" max="30" value={years}
        onChange={(e) => setYears(Number(e.target.value))} />
      <div className="result" aria-live="polite">
        <div className="small">You could have about</div>
        <div className="big">{money(total)}</div>
        <div className="small">You put in {money(monthly * months)}</div>
      </div>
      <p className="small" style={{ marginTop: 12 }}>
        Illustration only: assumes 5% a year, compounded monthly, in US dollars. Real returns vary.
      </p>
    </div>
  )
}
