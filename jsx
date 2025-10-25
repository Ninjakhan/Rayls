// App.jsx
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import "./App.css";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function App() {
  const [transactions, setTransactions] = useState([]);
  const [assets, setAssets] = useState([
    { name: "Token A", amount: 100 },
    { name: "Token B", amount: 50 },
  ]);

  const [chartData, setChartData] = useState({
    labels: ["0s", "3s", "6s", "9s", "12s"],
    datasets: [
      {
        label: "Transaction Volume",
        data: [10, 20, 15, 25, 30],
        backgroundColor: "rgba(74,144,226,0.2)",
        borderColor: "#4a90e2",
        borderWidth: 2,
      },
    ],
  });

  // Fake live demo API
  useEffect(() => {
    const interval = setInterval(() => {
      const newTx = {
        id: transactions.length + 1,
        from: `User${Math.floor(Math.random() * 100)}`,
        to: `User${Math.floor(Math.random() * 100)}`,
        amount: Math.floor(Math.random() * 50),
      };
      setTransactions((prev) => [newTx, ...prev].slice(0, 5));

      // Update chart
      setChartData((prev) => {
        const newData = [...prev.datasets[0].data, newTx.amount].slice(-5);
        return {
          ...prev,
          datasets: [{ ...prev.datasets[0], data: newData }],
        };
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [transactions.length]);

  const handleCrossChain = (from, to) => {
    alert(`Cross-chain transfer from ${from} to ${to} executed!`);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Rayls Dashboard</h1>
      </header>

      <section className="assets">
        <h2>Your Assets</h2>
        <div className="asset-cards">
          {assets.map((asset, index) => (
            <div key={index} className="asset-card">
              <h3>{asset.name}</h3>
              <p>{asset.amount}</p>
              <button className="cross-chain-btn" onClick={() => handleCrossChain(asset.name, "Other Chain")}>
                Cross-Chain Transfer
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="live-demo">
        <h2>Live Transactions</h2>
        <ul>
          {transactions.map((tx) => (
            <li key={tx.id}>
              {tx.from} → {tx.to}: {tx.amount} tokens
            </li>
          ))}
        </ul>
      </section>

      <section className="chart">
        <h2>Transaction Volume</h2>
        <Line data={chartData} />
      </section>
    </div>
  );
}

export default App;

/* App.css */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f5f7fa;
  color: #333;
}

.header {
  background: #4a90e2;
  color: white;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.assets, .live-demo, .chart {
  margin: 2rem auto;
  width: 90%;
  max-width: 900px;
}

.asset-cards {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.asset-card {
  background: white;
  padding: 1rem;
  flex: 1 1 150px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  text-align: center;
}

.cross-chain-btn {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  background: #4a90e2;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

.cross-chain-btn:hover {
  background: #357ab8;
}

.live-demo ul {
  list-style: none;
  padding: 0;
}

.live-demo li {
  background: white;
  margin: 0.5rem 0;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  box-shadow: 0 1px 5px rgba(0,0,0,0.1);
}

.chart {
  background: white;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}