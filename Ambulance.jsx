import React from 'react';

const Ambulance = () => {
 /* const handleCall = async () => {
    const res = await fetch("http://localhost:8000/api/alert/", { method: "POST" });
    const data = await res.json();
    alert(data.message);
  };
  onClick={handleCall}*/

  return (
    <button 
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl"      
    >
      Call Ambulance
    </button>
  );
};

export default Ambulance;
