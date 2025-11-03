import { useRef, useState, useEffect } from "react";
import Button from "@mui/material/Button";
import SymptomSearch from "./searchSymptoms";
import { useGlobalContext } from "./context";
import cancelIcon from "../img/cross icon.svg";
import axios from "axios";
import Prediction from "./Prediction";
import dpImg from "../img/dp-image.svg";

const DpWindow = () => {
  const { options } = useGlobalContext();
  const index = useRef(null);
  const allSymptomsString = useRef(null);

  const [symptoms, setSymptoms] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [copySymptoms, setCopySymptoms] = useState([]);
  const [allSymptoms, setAllSymptoms] = useState(
    Array(options.length + 1).fill("0")
  );
  const [selectedSymptom, setSelectedSymptom] = useState(null);

  // 🔹 Check for duplicates
  const isDuplicate = (symptom) => symptoms.includes(symptom);

  // 🔹 Add symptom handler
  const handleAddSymptom = () => {
    if (selectedSymptom && !isDuplicate(selectedSymptom)) {
      index.current = options.indexOf(selectedSymptom) + 1;
      addSymptom(selectedSymptom);
      setSelectedSymptom(null);
    } else if (isDuplicate(selectedSymptom)) {
      alert("This symptom has already been added!");
    } else {
      alert("Choose a valid symptom");
    }
  };

  // 🔹 On Predict click
  const handleClick = () => {
    if (symptoms.length !== 0) {
      setCopySymptoms(allSymptoms);
    } else {
      alert("Please add at least one symptom before predicting.");
    }
  };

  // 🔹 Clear all
  const clearSymptoms = () => {
    setSymptoms([]);
    setAllSymptoms(Array(options.length + 1).fill("0"));
    setPrediction(null);
  };

  // 🔹 Add a symptom
  const addSymptom = (symptom) => {
    if (!symptom) return;
    if (!isDuplicate(symptom)) {
      setSymptoms((prev) => [...prev, symptom]);
      const idx = options.indexOf(symptom) + 1;
      setAllSymptoms((prev) => {
        const updated = [...prev];
        updated[idx] = "1";
        return updated;
      });
    }
  };

  // 🔹 Remove a symptom
  const removeSymptom = (symptom) => {
    setSymptoms((prev) => prev.filter((s) => s !== symptom));
    const symptomIndex = options.indexOf(symptom) + 1;
    setAllSymptoms((prev) => {
      const updated = [...prev];
      updated[symptomIndex] = "0";
      return updated;
    });
    if (symptoms.length === 1) setPrediction(null);
  };

  // 🔹 Convert array to binary string when updated
  useEffect(() => {
    if (index.current !== null) {
      const updated = [...allSymptoms];
      updated[index.current] = "1";
      setAllSymptoms(updated);
    }
  }, [index.current]);

  // 🔹 Send to backend for prediction
  useEffect(() => {
    allSymptomsString.current = allSymptoms.join("");
    if (copySymptoms.length === 0) return;

    axios
      .get(`http://127.0.0.1:8000/prediction/${allSymptomsString.current}`)
      .then((response) => {
        if (symptoms.length !== 0) {
          setPrediction(response.data);
        }
      })
      .catch((error) => {
        console.error("Prediction error:", error);
      });
  }, [copySymptoms]);

  return (
    <div className="dpWindow w-full flex flex-col items-center justify-center px-4 py-6">
      {/* 🔹 Search and Add Symptoms */}
      <div className="bttns-container flex w-2/3 xl:w-1/2 justify-center mb-6">
        <SymptomSearch
          handleAddSymptom={handleAddSymptom}
          selectedSymptom={selectedSymptom}
          setSelectedSymptom={setSelectedSymptom}
        />
      </div>

      {/* 🔹 Symptoms and Prediction Section */}
      <div className="symptoms w-5/6 flex flex-col lg:flex-row justify-center gap-8">
        {/* Symptoms List */}
        <div className="w-full md:w-4/5 lg:w-1/2 overflow-y-scroll max-h-[500px] p-4 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-3 text-teal-700">
            Your Symptoms
          </h2>
          <div className="flex flex-wrap bg-green-50 rounded-md p-3 min-h-[100px]">
            {symptoms.length === 0 ? (
              <div className="text-gray-500 italic text-center w-full">
                Add your first symptom
              </div>
            ) : (
              symptoms.map((symptom) => (
                <div
                  key={symptom}
                  className="added-symptom p-2 m-1.5 flex items-center bg-teal-100 rounded-full shadow-sm"
                >
                  <div className="mr-2">{symptom}</div>
                  <button onClick={() => removeSymptom(symptom)}>
                    <img
                      src={cancelIcon}
                      alt="remove"
                      className="h-4 w-4 hover:scale-110 transition-transform"
                    />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="btn-container flex gap-4 mt-4 justify-center">
            <Button
              variant="outlined"
              color="primary"
              onClick={handleClick}
              className="w-1/2 md:w-1/3 h-11"
            >
              Predict
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={clearSymptoms}
              className="w-1/2 md:w-1/3 h-11"
            >
              Clear Symptoms
            </Button>
          </div>
        </div>

        {/* Prediction Display */}
        <div className="w-full md:w-4/5 lg:w-1/3 p-4 flex flex-col items-center">
          <h2 className="text-2xl font-semibold mb-3 text-indigo-700">
            Prediction
          </h2>
          {prediction ? (
            <Prediction prediction={prediction} />
          ) : (
            <div className="w-full h-full bg-sky-50 mt-2 rounded-md flex items-center justify-center text-gray-500 italic p-4">
              No prediction
            </div>
          )}
        </div>
      </div>

      {/* 🔹 About Section */}
      <section className="w-full flex flex-col lg:flex-row justify-center items-center sm:px-8 md:px-16 mt-10">
        <div className="hero flex flex-col justify-center sm:w-5/6 md:w-1/2 mb-6 lg:mb-0">
          <div className="hero-text text-3xl lg:text-4xl mb-4 font-semibold text-gray-700">
            About our Disease Predictor
          </div>
          <div className="text-base xl:text-lg text-gray-600 leading-relaxed">
            Introducing our advanced Disease Predictor — a powerful AI-driven
            system designed to simplify healthcare for you. Built with
            cutting-edge machine learning and trained on extensive medical data,
            it provides accurate predictions and health insights. With an
            intuitive interface and actionable results, you can gain valuable
            insights into potential conditions and take proactive steps to
            safeguard your well-being.
          </div>
        </div>
        <div className="img-wrapper w-full md:w-1/2 flex justify-center">
          <img src={dpImg} alt="hero-image" className="w-4/5 max-w-lg" />
        </div>
      </section>
    </div>
  );
};

export default DpWindow;
