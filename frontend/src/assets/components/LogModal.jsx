import React, { useEffect, useRef } from "react";
import crossIcon from "../img/cross icon.svg";
import { TextField, Button, Grid } from "@mui/material";
import axios from "axios";
import { useGlobalContext } from "./context";

const LogModal = ({ logModal, setLogModal }) => {
  const { fetchData, setData, data, url } = useGlobalContext();

  const afterRef = useRef("");
  const beforeRef = useRef("");
  const highRef = useRef("");
  const lowRef = useRef("");
  const dateRef = useRef("");

  // Set current date string on mount
  useEffect(() => {
    const currentDate = new Date();
    const year = currentDate.getFullYear().toString().slice(-2);
    const month = currentDate.toLocaleString("default", { month: "short" });
    const day = currentDate.getDate();
    const dateString = `${day} ${month} '${year}`;
    dateRef.current = dateString;
  }, []);

  // Close modal function
  const closeLogModal = () => {
    setLogModal(false);
  };

  // Handle submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    setData((prevData) => {
      const updatedData = { ...prevData };

      const highValue = highRef.current.value;
      const lowValue = lowRef.current.value;
      const beforeValue = beforeRef.current.value;
      const afterValue = afterRef.current.value;
      const dateValue = dateRef.current;

      // Blood Pressure log
      if (highValue !== "" && lowValue !== "") {
        updatedData.bp_log.high.push(highValue);
        updatedData.bp_log.low.push(lowValue);
        updatedData.bp_log.date.push(dateValue);
      }

      // Glucose log
      if (beforeValue !== "" && afterValue !== "") {
        updatedData.blood_glucose.before.push(beforeValue);
        updatedData.blood_glucose.after.push(afterValue);
        updatedData.blood_glucose.date.push(dateValue);
      }

      return updatedData;
    });

    try {
      await axios.put(url, data, { withCredentials: true });
      await fetchData();
    } catch (error) {
      console.error("Error updating data:", error);
    }

    closeLogModal();
  };

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.classList.contains("modal")) {
        closeLogModal();
      }
    };
    if (logModal) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [logModal]);

  // Don’t render when modal is closed
  if (!logModal) return null;

  return (
    <div className="modal fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg flex flex-col gap-4 items-center w-96 sm:w-[30rem] p-6 relative animate-fadeIn">
        {/* Close button */}
        <div className="w-full flex justify-end">
          <button onClick={closeLogModal} className="hover:scale-105 transition">
            <img src={crossIcon} alt="close-icon" className="w-6 h-6" loading="lazy" />
          </button>
        </div>

        <h1 className="text-3xl font-semibold text-gray-700 mb-2">MEDICAL LOG</h1>

        <form
          className="w-full flex flex-col gap-5 items-center"
          onSubmit={handleSubmit}
        >
          <h2 className="text-lg text-teal-600 font-semibold">{dateRef.current}</h2>

          {/* Blood Pressure Section */}
          <h3 className="w-full text-xl font-semibold text-gray-800">
            Blood Pressure Level
          </h3>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField name="high" label="High" inputRef={highRef} type="number" fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField name="low" label="Low" inputRef={lowRef} type="number" fullWidth />
            </Grid>
          </Grid>

          {/* Glucose Section */}
          <h3 className="w-full text-xl font-semibold text-gray-800 mt-3">
            Glucose Level
          </h3>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                name="before"
                label="Before Breakfast"
                inputRef={beforeRef}
                type="number"
                fullWidth
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                name="after"
                label="After Breakfast"
                inputRef={afterRef}
                type="number"
                fullWidth
              />
            </Grid>
          </Grid>

          <Button variant="outlined" color="success" type="submit" className="mt-3">
            Add
          </Button>
        </form>
      </div>
    </div>
  );
};

export default LogModal;
