import React from "react";

const DoctorPanel = () => {
  const doctors = [
    { name: "Dr. John", dept: "Cardiology" },
    { name: "Dr. Smith", dept: "Neurology" },
    { name: "Dr. David", dept: "Orthopedic" },
  ];
  return (
    <div className="bg-white p-5 rounded shadow">
      <h3 className="text-lg font-semibold mb-4">Doctors on duty</h3>
      {doctors.map((doc, index) => (
        <div key={index} className="flex justify-between border-b py-2">
          <span>{doc.name}</span>
          <span className="text-gray-500">{doc.dept}</span>
        </div>
      ))}
    </div>
  );
};

export default DoctorPanel;
