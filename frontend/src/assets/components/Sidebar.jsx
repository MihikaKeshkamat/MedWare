import React from "react";
import record from "../img/record.svg";
import profile from "../img/profile.svg";
import settings from "../img/settings.svg";
import consumption from "../img/cons.svg";

const Sidebar = ({
  setRecord,
  setLogModal,
  setProfileModal,
  setConsumptionModal,
}) => {
  // Handlers for each sidebar button
  const handleRecord = () => setRecord(true);
  const handleLogModal = () => setLogModal(true);
  const handleProfileModal = () => setProfileModal(true);
  const handleConsumptionModal = () => setConsumptionModal(true);

  return (
    <div className="flex sm:flex-col justify-center items-center gap-5 py-4 bg-gray-900 sm:rounded-xl shadow-md">
      {/* Profile Button */}
      <button
        onClick={handleProfileModal}
        className="w-10 h-10 p-1 rounded-full bg-gray-100 hover:bg-teal-100 hover:scale-90 transition-transform duration-200"
        title="Edit Profile"
      >
        <img src={profile} alt="Profile" className="w-full" />
      </button>

      {/* Record Button */}
      <button
        onClick={handleRecord}
        className="w-10 h-10 p-1 rounded-full bg-gray-100 hover:bg-sky-100 hover:scale-90 transition-transform duration-200"
        title="Update Medical Record"
      >
        <img src={record} alt="Record" className="w-full" />
      </button>

      {/* Log Modal Button */}
      <button
        onClick={handleLogModal}
        className="w-10 h-10 p-1.5 rounded-full bg-gray-100 hover:bg-indigo-100 hover:scale-90 transition-transform duration-200"
        title="Add Logs"
      >
        <img src={settings} alt="Logs" className="w-full" />
      </button>

      {/* Consumption Modal Button */}
      <button
        onClick={handleConsumptionModal}
        className="w-9 h-9 p-1 rounded-full bg-gray-100 hover:bg-emerald-100 hover:scale-90 transition-transform duration-200"
        title="Update Consumption"
      >
        <img src={consumption} alt="Consumption" className="w-full" />
      </button>
    </div>
  );
};

export default Sidebar;
