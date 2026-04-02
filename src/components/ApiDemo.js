import React, { useState } from 'react';
import './ApiDemo.css';

const ApiDemo = () => {
  const [systemData, setSystemData] = useState(null);

  const fetchSystemInfo = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/sysinfo');
      const jsonData = await response.json();
      setSystemData(jsonData);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  return (
    <div className="api-demo">
      <h3>System Info (Node API)</h3>
      <button onClick={fetchSystemInfo}>Fetch Details</button>
      
      {systemData ? (
        <div className="api-results">
          <p>OS Platform: {systemData.platform}</p>
          <p>Free Memory: {(systemData.freemem / 1024 / 1024).toFixed(2)} MB</p>
          <p>Uptime: {systemData.uptime} seconds</p>
        </div>
      ) : (
        <p>No data fetched yet. Click the button above.</p>
      )}
    </div>
  );
};

export default ApiDemo;
