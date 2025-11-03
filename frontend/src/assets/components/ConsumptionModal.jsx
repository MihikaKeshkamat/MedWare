import React, { useEffect } from "react";
import crossIcon from "../img/cross icon.svg";
import {
  TextField,
  Button,
  FormControl,
  Select,
  MenuItem,
  Grid,
  InputLabel,
} from "@mui/material";
import { useGlobalContext } from "./context";

const ConsumptionModal = ({ consumptionModal, setConsumptionModal }) => {
  const { handleDashboardChange, data, handleDashboardSubmit } =
    useGlobalContext();

  const closeConsumptionModal = () => {
    setConsumptionModal(false);
  };

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.classList.contains("modal")) {
        closeConsumptionModal();
      }
    };
    if (consumptionModal) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [consumptionModal]);

  if (!consumptionModal) {
    return null;
  }

  return (
    <div className="modal fixed top-0 left-0 w-screen h-screen flex justify-center items-center bg-black bg-opacity-30 z-50">
      <div className="bg-white w-[90%] md:w-[40%] rounded-lg p-6 shadow-xl flex flex-col justify-center items-center relative animate-fadeIn">
        {/* Close button */}
        <div className="w-full flex justify-end">
          <button
            onClick={closeConsumptionModal}
            className="z-50 hover:scale-105 transition-transform"
          >
            <img
              src={crossIcon}
              alt="close-icon"
              className="w-6 h-6"
              loading="lazy"
            />
          </button>
        </div>

        {/* Form */}
        <form
          className="w-full flex flex-col gap-6 mt-2"
          onSubmit={(e) => {
            e.preventDefault();
            closeConsumptionModal();
            handleDashboardSubmit(e);
          }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <h1 className="text-2xl p-1 font-semibold text-gray-800 text-center">
                Consumption Data
              </h1>
            </Grid>

            {/* Smoking Consumption */}
            <Grid item xs={12}>
              <FormControl variant="outlined" fullWidth>
                <InputLabel id="smoking-select-label">
                  Smoking Consumption
                </InputLabel>
                <Select
                  labelId="smoking-select-label"
                  value={data.smoke_cons || ""}
                  onChange={handleDashboardChange}
                  name="smoke_cons"
                  label="Smoking Consumption"
                >
                  <MenuItem value={"No Consumption"}>Non Smoker</MenuItem>
                  <MenuItem value={"Mild Smoking"}>Mild Smoking</MenuItem>
                  <MenuItem value={"Oftenly Smokes/ Addiction"}>
                    Addiction
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* Alcohol Consumption */}
            <Grid item xs={12}>
              <FormControl variant="outlined" fullWidth>
                <InputLabel id="alcohol-select-label">
                  Alcohol Consumption
                </InputLabel>
                <Select
                  labelId="alcohol-select-label"
                  value={data.alcohol_cons || ""}
                  onChange={handleDashboardChange}
                  name="alcohol_cons"
                  label="Alcohol Consumption"
                >
                  <MenuItem value={"No Consumption"}>No Consumption</MenuItem>
                  <MenuItem value={"Mild Consumption"}>Mild</MenuItem>
                  <MenuItem value={"High Consumption"}>
                    High Consumption
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Submit Button */}
          <Button
            variant="contained"
            color="success"
            type="submit"
            className="mt-4"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ConsumptionModal;
