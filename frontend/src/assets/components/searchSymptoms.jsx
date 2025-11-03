import React from "react";
import { Autocomplete, Button, TextField } from "@mui/material";
import { useGlobalContext } from "./context";

const SymptomSearch = ({
  selectedSymptom,
  setSelectedSymptom,
  handleAddSymptom,
}) => {
  const { options } = useGlobalContext();

  return (
    <div className="flex w-4/5 lg:w-full justify-center items-center gap-3">
      <Autocomplete
        options={options}
        value={selectedSymptom}
        onChange={(e, newValue) => {
          setSelectedSymptom(newValue);
        }}
        className="searchbox w-full bg-white rounded-md"
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            color="primary"
            label="Enter your symptoms..."
            fullWidth
          />
        )}
      />

      <Button
        variant="outlined"
        color="info"
        onClick={handleAddSymptom}
        size="large"
        className="h-14 w-24 hover:scale-105 transition-transform"
      >
        Add
      </Button>
    </div>
  );
};

export default SymptomSearch;
