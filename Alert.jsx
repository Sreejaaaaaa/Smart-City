import React, { useEffect, useState } from 'react';

const Alert = () => {
  const [alert, setAlert] = useState(false);
  const [confidence, setConfidence] = useState(0);

  /*useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:8000/api/detect/")
        .then(res => res.json())
        .then(data => {
          setAlert(data.accident_detected);
          setConfidence(data.confidence);
        });
    }, 2000);
    return () => clearInterval(interval);
  }, []);*/

  return (
    <div className={`p-4 rounded-xl ${alert ? "bg-red-600" : "bg-green-600"} text-white`}>
      {alert ? (
        <>
          <h2>⚠️ Accident Detected!</h2>
          <p>Confidence: {confidence.toFixed(2)}</p>
        </>
      ) : (
        <h2>✅ Monitoring...</h2>
      )}
    </div>
  );
};

export default Alert;
