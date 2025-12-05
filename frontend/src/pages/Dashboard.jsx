import React from 'react'
import "./Dashboard.css"

function Dashboard({ sales = [], mobiles = [], brands = [], investors = [] }) {

  
  const totalSalesAmount = sales.reduce(
    (sum, sale) => sum + Number.parseFloat(sale.quantity || 0) * Number.parseFloat(sale.price || 0),
    0
  );


  const totalMobileValue = mobiles.reduce(
    (sum, mobile) => sum + (Number.parseFloat(mobile.price) || 0) * (Number.parseInt(mobile.quantity) || 0),
    0
  );

  // Total investors amount
  const totalInvestment = investors.reduce(
    (sum, investor) => sum + (Number.parseFloat(investor.investmentAmount) || 0),
    0
  );

  // Average mobile price
  const avgPrice =
    mobiles.length > 0
      ? (
          mobiles.reduce((sum, m) => sum + Number.parseFloat(m.price || 0), 0) / mobiles.length
        ).toFixed(2)
      : 0;

  // -------------------------
  // 🔥 DYNAMIC SALES TREND LOGIC
  // -------------------------

  // Each sale revenue = quantity * price
  const trendData = sales.map((sale) =>
    Number(sale.quantity) * Number(sale.price)
  );

  const safeTrend = trendData.length > 0 ? trendData : [0];

  const max = Math.max(...safeTrend);
  const min = Math.min(...safeTrend);


  const normalize = (value) =>
    max === min ? 80 : 100 - ((value - min) / (max - min)) * 80;


  const points = safeTrend
    .map((value, i) => {
      const x = 20 + i * 50; 
      const y = normalize(value);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="dashboard">
      
      <div className="dashboard-title">
        <h1>Mobile Sales Dashboard</h1>
        <p>Welcome to Dashboard</p>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-label">Total Sales</p>
          <h2 className="stat-value">{sales.length}</h2>
        </div>

        <div className="stat-card">
          <p className="stat-label">Total Revenue</p>
          <h2 className="stat-value">${totalSalesAmount.toFixed(2)}</h2>
        </div>

        <div className="stat-card">
          <p className="stat-label">Average Price</p>
          <h2 className="stat-value">${avgPrice}</h2>
        </div>

        <div className="stat-card">
          <p className="stat-label">Total Brands</p>
          <h2 className="stat-value">{brands.length}</h2>
        </div>
      </div>

      
      <div className="charts-row">

        
        <div className="chart-section">
          <h3>Sales Trend</h3>
          <div className="chart-placeholder">
            <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid meet">
              <defs>
                <pattern id="grid" width="50" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 30" fill="none" stroke="#ddd" strokeWidth="0.5" />
                </pattern>
              </defs>

              <rect width="100%" height="100%" fill="url(#grid)" />

              
              <polyline
                points={points}
                stroke="#0066cc"
                strokeWidth="2"
                fill="none"
              />

              
              {points.split(" ").map((pt, index) => {
                const [cx, cy] = pt.split(",");
                return <circle key={index} cx={cx} cy={cy} r="3" fill="#0066cc" />;
              })}
            </svg>
          </div>
        </div>

        
        <div className="chart-section">
          <h3>Investors</h3>
          <div className="chart-placeholder empty-placeholder scroll-table">
            {investors.length > 0 ? (
              <table className="investor-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {investors.map((inv, i) => (
                    <tr key={i}>
                      <td>{inv.name}</td>
                      <td>{inv.email}</td>
                      <td>{inv.phone}</td>
                      <td>₹{inv.investmentAmount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No investors available</p>
            )}
          </div>
        </div>
      </div>

      
      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-label">Total Investors</p>
          <h2 className="stat-value">{investors.length}</h2>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total Mobiles</p>
          <h2 className="stat-value">{mobiles.length}</h2>
        </div>
        <div className="stat-card">
          <p className="stat-label">Active Brands</p>
          <h2 className="stat-value">{brands.length}</h2>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
