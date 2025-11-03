import React, { useEffect } from "react";
import crossIcon from "../img/cross icon.svg";
import {
  TextField,
  Button,
  Grid,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";
import { useGlobalContext } from "./context";

const ProfileModal = ({ profileModal, setProfileModal }) => {
  const { handleDashboardChange, data, handleDashboardSubmit } =
    useGlobalContext();

  const closeModal = () => {
    setProfileModal(false);
  };

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.classList.contains("modal")) {
        closeModal();
      }
    };

    if (profileModal) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [profileModal]);

  if (!profileModal) {
    return null;
  }

  return (
    <div className="modal fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white flex flex-col justify-center items-center p-6 rounded-2xl shadow-lg w-11/12 sm:w-3/5 lg:w-2/5 relative">
        {/* Close Button */}
        <div className="w-full flex justify-end">
          <button
            onClick={closeModal}
            className="hover:scale-110 transition-transform"
          >
            <img src={crossIcon} alt="close" loading="lazy" className="w-6 h-6" />
          </button>
        </div>

        {/* Title */}
        <h1 className="text-3xl pb-6 font-semibold text-gray-700 text-center">
          Edit Profile
        </h1>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleDashboardSubmit(e);
            closeModal();
          }}
          className="w-full flex flex-col gap-4 items-center"
        >
          <Grid container spacing={2}>
            {/* First Name */}
            <Grid item xs={6}>
              <TextField
                name="first_name"
                label="First Name"
                fullWidth
                value={data.first_name || ""}
                onChange={handleDashboardChange}
              />
            </Grid>

            {/* Last Name */}
            <Grid item xs={6}>
              <TextField
                name="last_name"
                label="Last Name"
                fullWidth
                value={data.last_name || ""}
                onChange={handleDashboardChange}
              />
            </Grid>

            {/* Age */}
            <Grid item xs={6}>
              <TextField
                name="age"
                label="Age"
                type="number"
                fullWidth
                value={data.age || ""}
                onChange={handleDashboardChange}
              />
            </Grid>

            {/* Sex */}
            <Grid item xs={6}>
              <InputLabel>Sex</InputLabel>
              <Select
                name="sex"
                value={data.sex || ""}
                onChange={handleDashboardChange}
                fullWidth
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </Select>
            </Grid>

            {/* Height */}
            <Grid item xs={6}>
              <TextField
                name="height"
                label="Height (cm)"
                type="number"
                fullWidth
                value={data.height || ""}
                onChange={handleDashboardChange}
              />
            </Grid>

            {/* Weight */}
            <Grid item xs={6}>
              <TextField
                name="weight"
                label="Weight (kg)"
                type="number"
                fullWidth
                value={data.weight || ""}
                onChange={handleDashboardChange}
              />
            </Grid>

            {/* Date of Birth */}
            <Grid item xs={4}>
              <TextField
                name="dob_day"
                label="Day"
                variant="outlined"
                fullWidth
                helperText="Date of Birth"
                type="number"
                value={data.dob_day || ""}
                onChange={handleDashboardChange}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                name="dob_month"
                label="Month"
                variant="outlined"
                fullWidth
                helperText="Month of Birth"
                type="number"
                value={data.dob_month || ""}
                onChange={handleDashboardChange}
              />
            </Grid>
            <Grid item xs={4}>
              <TextField
                name="dob_year"
                label="Year"
                variant="outlined"
                fullWidth
                helperText="Year of Birth"
                type="number"
                value={data.dob_year || ""}
                onChange={handleDashboardChange}
              />
            </Grid>

            {/* Diet */}
            <Grid item xs={6}>
              <InputLabel>Diet Type</InputLabel>
              <Select
                name="diet"
                value={data.diet || ""}
                onChange={handleDashboardChange}
                fullWidth
              >
                <MenuItem value="Vegan">Vegan</MenuItem>
                <MenuItem value="Vegetarian">Vegetarian</MenuItem>
                <MenuItem value="Non-Vegetarian">Non-Vegetarian</MenuItem>
              </Select>
            </Grid>

            {/* Exercise */}
            <Grid item xs={6}>
              <InputLabel>Exercise</InputLabel>
              <Select
                name="exercise"
                value={data.exercise || ""}
                onChange={handleDashboardChange}
                fullWidth
              >
                <MenuItem value="Yoga">Yoga</MenuItem>
                <MenuItem value="Mild Exercises">Mild Exercises - Walks, Jogs</MenuItem>
                <MenuItem value="Heavy Exercises">Heavy Exercises - Running, Lifting</MenuItem>
                <MenuItem value="No">No Exercise</MenuItem>
              </Select>
            </Grid>
          </Grid>

          {/* Submit Button */}
          <Button
            variant="outlined"
            color="primary"
            type="submit"
            className="w-48 mt-4"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
