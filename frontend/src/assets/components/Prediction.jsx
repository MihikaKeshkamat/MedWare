import React from "react";

const Prediction = ({ prediction }) => {
  // Convert probability (0–1) to percentage with 2 decimals
  const handleProbability = (probability) => {
    const percentage = (probability * 100).toFixed(2);
    return `${percentage}%`;
  };

  // Get the probability of the first predicted disease, if any
  const firstDiseaseProbability =
    prediction.length > 0 ? prediction[0].diseases_prob[0] : null;

  // Show notice if probability > 0.5 (i.e., 50%)
  const showNotice =
    firstDiseaseProbability !== null && firstDiseaseProbability > 0.5;

  return (
    <>
      <div className="bg-teal-50 h-full mt-1 flex flex-col justify-start p-2 rounded-md">
        {prediction.length > 0 ? (
          prediction[0].diseases.map((disease, index) => (
            <div
              key={index}
              className="rounded-md m-1 py-1 px-2 bg-sky-100 text-gray-800 flex justify-between"
            >
              <div className="font-medium">{disease}</div>
              <div className="text-gray-700 text-sm">
                {handleProbability(prediction[0].diseases_prob[index])}
              </div>
            </div>
          ))
        ) : (
          <p className="italic text-gray-600 p-2 text-center">
            No prediction available
          </p>
        )}
      </div>

      <div className="p-2 bg-violet-100 mt-2 rounded-md uppercase text-center font-semibold text-gray-700">
        {showNotice ? "Consult a doctor" : "No immediate concern"}
      </div>
    </>
  );
};

export default Prediction;
