
import { useState } from 'react'
import './App.css'

function App() {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')

  const [emi, setEmi] = useState(null)
  const [totalInterest, setTotalInterest] = useState(null)
  const [totalPayment, setTotalPayment] = useState(null)

  const [errors, setErrors] = useState({})

  const calculateEMI = () => {
    const P = Number(amount)
    const annualRate = Number(rate)
    const years = Number(tenure)

    const newErrors = {}

    // Input validation

    if (amount.trim() === '' || !Number.isFinite(P) || P <= 0) {
      newErrors.amount = 'Please enter a valid loan amount'
    }

    if (rate.trim() === '' || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      newErrors.rate = 'Interest rate must be between 0 and 100'
    }

    if (tenure.trim() === '' || !Number.isInteger(years) || years < 1 || years > 30) {
      newErrors.tenure = 'Tenure must be between 1 and 30 years'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setEmi(null)
      setTotalInterest(null)
      setTotalPayment(null)
      return
    }

    // EMI calculation

    const N = years * 12
    const R = annualRate / 12 / 100

    let monthlyEMI

    if (R === 0) {
      monthlyEMI = P / N
    } else {
      monthlyEMI =
        (P * R * Math.pow(1 + R, N)) /
        (Math.pow(1 + R, N) - 1)
    }

    // Total calculations

    const payment = monthlyEMI * N
    const interest = payment - P

    setEmi(monthlyEMI)
    setTotalInterest(interest)
    setTotalPayment(payment)
  }

  // Reset calculator

  const resetCalculator = () => {
    setAmount('')
    setRate('')
    setTenure('')
    setEmi(null)
    setTotalInterest(null)
    setTotalPayment(null)
    setErrors({})
  }

  return (
    <div className="container">

      <h1>Loan EMI Calculator</h1>
      <p>Calculate your monthly loan payments</p>

      <div className="form-group">
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter loan amount"
        />
        {errors.amount && (
          <small className="error">{errors.amount}</small>
        )}
      </div>

      <div className="form-group">
        <label>Interest Rate (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="Enter interest rate"
        />
        {errors.rate && (
          <small className="error">{errors.rate}</small>
        )}
      </div>

      <div className="form-group">
        <label>Loan Tenure (Years)</label>
        <input
          type="number"
          min="1"
          max="30"
          step="1"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="Enter tenure"
        />
        {errors.tenure && (
          <small className="error">{errors.tenure}</small>
        )}
      </div>

      <button onClick={calculateEMI}>
        Calculate EMI
      </button>

      <button className="reset-button" onClick={resetCalculator}>
        Reset
      </button>

      {emi !== null && (
        <div className="result">
          <h2>Monthly EMI: ₹{emi.toFixed(2)}</h2>
          <h3>Total Interest: ₹{totalInterest.toFixed(2)}</h3>
          <h3>Total Payment: ₹{totalPayment.toFixed(2)}</h3>
        </div>
      )}

    </div>
  )
}

export default App
