import React from 'react';

function CounterDisplay({ count, step, setStep, minLimit, setMinLimit, maxLimit, setMaxLimit, increment, decrement, reset, history }) {
  return (
    <div className="counter-card">
      <h2 className={`counter-value ${count !== 0 ? 'animate-counter' : ''}`}>Counter: {count}</h2>
      <div className="settings">
        <label>Step: <input type="number" value={step} onChange={(e) => setStep(Math.max(1, parseInt(e.target.value) || 1))} min="1" /></label>
        <label>Min: <input type="number" value={minLimit} onChange={(e) => setMinLimit(parseInt(e.target.value) || 0)} /></label>
        <label>Max: <input type="number" value={maxLimit} onChange={(e) => setMaxLimit(parseInt(e.target.value) || 100)} /></label>
      </div>
      <div className="button-group">
        <button className="increment-button" onClick={increment} title={`Increment by ${step}`}>+{step}</button>
        <button className="decrement-button" onClick={decrement} disabled={count <= minLimit} title={`Decrement by ${step}`}>-{step}</button>
        <button className="reset-button" onClick={reset} title="Reset counter">Reset</button>
      </div>
      {history.length > 0 && (
        <div className="history">
          <h3>History:</h3>
          <ul>{history.map((item, idx) => <li key={idx}>{item}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export default CounterDisplay;