import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import DoctorProfile from "./DoctorProfile";
import SkeletonLoader from "./SkeletonLoader";
import { Autocomplete, TextField } from "@mui/material";

const docOptions = [
  "All",
  "Family Medicine",
  "Internal Medicine",
  "Pediatrician",
  "Gynecologist",
  "Cardiologist",
  "Oncologist",
  "Gastroenterologist",
  "Pulmonologist",
  "Infectious Disease",
  "Nephrologist",
  "Endocrinologist",
  "Ophthalmologist",
  "Otolaryngologist",
  "Dermatologist",
  "Psychiatrist",
  "Neurologist",
  "Radiologist",
  "Anesthesiologist",
  "Surgeon",
  "Physician Executive",
];

const ContactDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [speciality, setSpeciality] = useState(null);
  const doctorType = useRef("All");

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/doctor/${doctorType.current}/`
      );
      console.log(response.data);
      setDoctors(response.data);
    } catch (error) {
      console.error("Error fetching doctor data:", error);
    }
  };

  // Fetch data initially
  useEffect(() => {
    fetchData();
  }, []);

  const handleDocChange = () => {
    if (!speciality || !docOptions.includes(speciality)) {
      alert("Please select a valid speciality option.");
    } else {
      doctorType.current = speciality;
      fetchData();
    }
  };

  return (
    <section className="w-full min-h-screen flex flex-col items-center p-5 bg-gray-50">
      {/* Search Bar */}
      <div className="flex flex-col md:flex-row w-80 md:w-3/5 justify-center items-center gap-3 mt-10">
        <Autocomplete
          options={docOptions}
          value={speciality}
          onChange={(e, newValue) => setSpeciality(newValue)}
          className="searchbox w-full bg-white shadow-md rounded-md"
          renderInput={(params) => (
            <TextField
              {...params}
              variant="outlined"
              color="primary"
              label="Select a speciality..."
            />
          )}
        />
        <button
          onClick={handleDocChange}
          className="w-24 text-base font-semibold text-center bg-teal-500 hover:bg-teal-600 text-white py-2 px-4 rounded-md transition-all duration-300"
        >
          Search
        </button>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 mt-8 mb-8 w-4/5"></div>

      {/* Doctor List */}
      <div className="flex justify-center w-full mt-4">
        {doctors.length > 0 ? (
          <DoctorProfile doctors={doctors} />
        ) : (
          <SkeletonLoader />
        )}
      </div>

      <article id="info-contact-doctor"></article>
    </section>
  );
};

export default ContactDoctor;
