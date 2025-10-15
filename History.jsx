import React, { useEffect, useState } from "react";
import "./History.css"; // 

const History = () => {
  const [logs, setLogs] = useState([
    {
      time: "2025-10-15 13:45:23",
      location: "MG Road, Bengaluru",
      confidence: "0.91",
      status: "Verified",
    },
    {
      time: "2025-10-15 12:10:54",
      location: "Electronic City, Bengaluru",
      confidence: "0.84",
      status: "Alert Sent",
    },
    {
      time: "2025-10-15 10:32:18",
      location: "Whitefield Main Rd, Bengaluru",
      confidence: "0.79",
      status: "Under Review",
    },
    {
      time: "2025-10-15 09:22:46",
      location: "Hebbal Flyover, Bengaluru",
      confidence: "0.88",
      status: "Resolved",
    },
  ]);

  /* Uncomment when backend API is ready
  useEffect(() => {
    fetch("http://localhost:8000/api/logs/")
      .then(res => res.json())
      .then(data => setLogs(data));
  }, []);
  */

  return (
    <div className="history-container">
      <h3 className="history-title">Accident History</h3>
      <table className="history-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Location</th>
            <th>Confidence</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr key={i}>
              <td>{log.time}</td>
              <td>{log.location}</td>
              <td>{log.confidence}</td>
              <td className={`status ${log.status.replace(" ", "-").toLowerCase()}`}>
                {log.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;
