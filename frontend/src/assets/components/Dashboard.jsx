import React, { useState, useEffect } from "react";
import axios from "axios";
import PatientForm from "./PatientForm";
import PatientProfile from "./PatientProfile";
import { useGlobalContext } from "./context";

// Set CSRF configuration for Django
axios.defaults.xsrfCookieName = "csrftoken";
axios.defaults.xsrfHeaderName = "X-CSRFToken";

const Dashboard = () => {
  const {
    handleInputChange,
    formData,
    handleFormSubmit,
    data,
    fetchData,
    loading,
  } = useGlobalContext();

  // Fetch patient data when the component mounts
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="pt-24 px-4 md:px-10 w-full min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Patient Info Form Section */}
      <div className="w-full md:w-4/5 lg:w-3/5 mb-8">
        <PatientForm
          profileData={formData}
          handleInputChange={handleInputChange}
          handleFormSubmit={handleFormSubmit}
          patientData={data}
        />
      </div>

      {/* Patient Profile Dashboard */}
      <div className="w-full md:w-4/5 lg:w-3/5">
        {loading ? (
          <div className="text-gray-500 text-center italic mt-10">
            Loading your dashboard...
          </div>
        ) : (
          <PatientProfile responseData={data} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
