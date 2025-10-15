import React, { useEffect, useState } from 'react';

const Live = () => {
  const [frame, setFrame] = useState(null);
/*
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:8000/api/livefeed/")
        .then(res => res.json())
        .then(data => setFrame(data.frame));
    }, 1000);
    return () => clearInterval(interval);
  }, []);*/

  return (
    <div className="bg-black p-2 rounded-xl">
      <h3 className="text-white mb-2">Live CCTV Feed</h3>
      {frame ? <img src={`data:image/jpeg;base64,${frame}`} alt="Live Feed" /> : <p>Loading...</p>}
    </div>
  );
};

export default Live;
