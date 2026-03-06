import React from "react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-purple-900 text-white p-5">
      <h3 className="text-3xl font-bold mb-10">Grapes HMS</h3>
      <ul className="space-y-4">
        <li className="cursor-pointer hover:text-gray-300">Dasboard</li>
        <li className="cursor-pointer hover:text-gray-300">Patients</li>
        <li className="cursor-pointer hover:text-gray-300">Doctors</li>
        <li className="cursor-pointer hover:text-gray-300">Appointments</li>
        <li className="cursor-pointer hover:text-gray-300">Surgeries</li>
        <li className="cursor-pointer hover:text-gray-300">Reports</li>
      </ul>
    </div>
  );
};

export default Sidebar;
