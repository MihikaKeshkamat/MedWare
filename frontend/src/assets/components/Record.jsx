import React, { useEffect } from "react";
import crossIcon from "../img/cross icon.svg";
import { TextField, Button } from "@mui/material";
import { useGlobalContext } from "./context";

const Record = ({ record, setRecord }) => {
  const { handleDashboardChange, data, handleDashboardSubmit } = useGlobalContext();

  // Close modal function
  const closeRecord = () => {
    setRecord(false);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.classList.contains("modal")) {
        closeRecord();
      }
    };

    if (record) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [record]);

  if (!record) {
    return null;
  }

  return (
    <div className="modal fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black bg-opacity-30 z-50">
      <div className="bg-white flex flex-col justify-center items-center p-6 rounded-2xl shadow-lg w-11/12 sm:w-3/5 lg:w-2/5 relative">
        {/* Close Button */}
        <div className="w-full flex justify-end">
          <button onClick={closeRecord} className="hover:scale-110 transition-transform">
            <img src={crossIcon} alt="close" loading="lazy" className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form
          className="w-full flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            handleDashboardSubmit(e);
            closeRecord();
          }}
        >
          <h1 className="text-2xl p-1 font-semibold text-gray-700 text-center">
            Update Your Medical Info
          </h1>

          {/* Current Medications */}
          <TextField
            name="current_med"
            label="Current Medications"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            helperText="Separate values by commas"
            onChange={handleDashboardChange}
            value={data.current_med || ""}
          />

          {/* Medical History */}
          <TextField
            name="medical_history"
            label="Medical History"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            helperText="Separate values by commas"
            onChange={handleDashboardChange}
            value={data.medical_history || ""}
          />

          {/* Submit Button */}
          <Button
            variant="outlined"
            color="success"
            type="submit"
            className="mt-3 w-40 self-center"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Record;
