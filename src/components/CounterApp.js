import React, { useState } from 'react';
import './CounterApp.css';

const CounterApp = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-app-container">
      <div className="counter-app">
        <h3>Simple Counter</h3>
        <div className="counter-display">{count}</div>
        <div className="counter-controls">
          <button onClick={() => setCount(count - 1)}>- Decrease</button>
          <button onClick={() => setCount(0)}>Reset</button>
          <button onClick={() => setCount(count + 1)}>+ Increase</button>
        </div>
      </div>
    </div>
  );
};

export default CounterApp;
