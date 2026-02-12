import React, { useEffect, useState } from 'react';
import axios from 'axios';

function DashboardScreen() {
  const [data, setData] = useState({ total: 0, breakdown: {}, budget_limit: 5000 });

  // Fetch data when this screen loads
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/analytics");
        setData(res.data);
      } catch (error) {
        console.error("Error fetching analytics", error);
      }
    };
    fetchData();
  }, []);

  // Calculate percentage for progress bar
  const percentage = Math.min((data.total / data.budget_limit) * 100, 100);

  return (
    <div className="screen-container">
      <h2>Analytics</h2>
      
      {/* Total Spent Card */}
      <div className="card">
        <h3>Total Spent</h3>
        <p className="big-number">₹{data.total}</p>
        <div style={{ background: '#eee', height: '10px', borderRadius: '5px', marginTop: '10px' }}>
          <div style={{ 
            background: percentage > 90 ? 'red' : '#28a745', 
            width: `${percentage}%`, 
            height: '100%', 
            borderRadius: '5px' 
          }}></div>
        </div>
        <small>{data.budget_limit - data.total} remaining from ₹{data.budget_limit}</small>
      </div>

      {/* Category Breakdown */}
      <div className="card">
        <h3>Where did it go?</h3>
        {Object.keys(data.breakdown).length === 0 ? (
          <p style={{color: '#888'}}>No expenses yet.</p>
        ) : (
          <ul>
            {Object.entries(data.breakdown).map(([category, amount]) => (
              <li key={category} style={{display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #eee'}}>
                <span>{category}</span>
                <strong>₹{amount}</strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DashboardScreen;