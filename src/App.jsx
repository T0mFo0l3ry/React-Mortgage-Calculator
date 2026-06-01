import { useState } from 'react';
import './App.css';

function App() {
  const [balance, setBalance] = useState('');
  const [rate, setRate] = useState('');
  const [term, setTerm] = useState('15');
  const [output, setOutput] = useState('');
  const [schedule, setSchedule] = useState([]);

  const calculate = (loanBalance, interestRate, loanTerm) => {
    const P = parseFloat(loanBalance);
    const annualRate = parseFloat(interestRate);
    const years = parseInt(loanTerm);

    if (isNaN(P) || isNaN(annualRate) || isNaN(years) || P <= 0 || annualRate <= 0) {
      setOutput("Please enter valid numbers");
      setSchedule([]);
      return;
    }

    const r = (annualRate / 100) / 12;
    const n = years * 12;

    const top = r * Math.pow(1 + r, n);
    const bottom = Math.pow(1 + r, n) - 1;
    const monthlyPayment = P * (top / bottom);

    setOutput(`$${monthlyPayment.toFixed(2)} is your payment`);

    let remainingBalance = P;
    const localSchedule = [];

    for (let month = 1; month <= n; month++) {
      const interestPayment = remainingBalance * r;
      const principalPayment = monthlyPayment - interestPayment;
      remainingBalance = remainingBalance - principalPayment;

      localSchedule.push({
        month: month,
        payment: monthlyPayment.toFixed(2),
        principal: principalPayment.toFixed(2),
        interest: interestPayment.toFixed(2),
        balance: Math.max(0, remainingBalance).toFixed(2)
      });
    }

    setSchedule(localSchedule);
  };

  return (
    <>
      <h1>Mortgage Calculator</h1>

      <div className="form-container">
        <div className="form-group">
          <label htmlFor="balance-input">Loan Balance</label>
          <input
            id="balance-input"
            type="number"
            data-testid="balance"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            placeholder="e.g. 200000"
          />
        </div>

        <div className="form-group">
          <label htmlFor="rate-input">Interest Rate (%)</label>
          <input
            id="rate-input"
            type="number"
            step="0.01"
            data-testid="rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 4.5"
          />
        </div>

        <div className="form-group">
          <label htmlFor="term-select">Loan Term (years)</label>
          <select
            id="term-select"
            data-testid="term"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          >
            <option value="15">15</option>
            <option value="30">30</option>
          </select>
        </div>

        <button
          type="button"
          data-testid="submit"
          onClick={() => calculate(balance, rate, term)}
        >
          Calculate
        </button>
      </div>

      <div id="output" data-testid="output">
        {output}
      </div>

      {schedule.length > 0 && (
        <div className="table-container">
          <h2>Amortization Schedule</h2>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Payment</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Remaining Balance</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.month}>
                  <td>{row.month}</td>
                  <td>${row.payment}</td>
                  <td>${row.principal}</td>
                  <td>${row.interest}</td>
                  <td>${row.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default App;