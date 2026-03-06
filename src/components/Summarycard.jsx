import React from 'react'

const Summarycard = () => {
  const cards = [
    { title: "Out Patients", count: 120 },
    { title: "In Patients", count: 80 },
    { title: "Surgeries", count: 25 },
    { title: "Doctors", count: 40 },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white p-5 rounded-lg gap-6 shadow">
          <h3 className="text-gray-500">{card.title}</h3>
          <p className="text-3xl font-bold mt-2">{card.count}</p>
        </div>
      ))}
    </div>
  );
}

export default Summarycard
