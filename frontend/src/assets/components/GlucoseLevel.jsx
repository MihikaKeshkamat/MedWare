import React from "react";

const GlucoseLevel = ({ responseData }) => {
  if (
    !responseData ||
    !responseData.blood_glucose ||
    !responseData.blood_glucose.date ||
    responseData.blood_glucose.date.length === 0
  ) {
    return (
      <p className="w-full h-full grid place-content-center italic text-gray-500">
        No values in log
      </p>
    );
  }

  // Helper function for conditional cell styling
  const getCellStyles = (value, isAfterColumn) => {
    if (isAfterColumn) {
      if (value > 180) return "bg-red-100"; // High post-meal glucose
    } else {
      if (value > 120) return "bg-red-100"; // High fasting glucose
    }
    return "";
  };

  let prevDate = null; // Track previous date to group same-day entries

  return (
    <div className="px-2 py-2 bg-white rounded-md shadow-sm overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200 text-gray-800">
            <th className="py-2 px-4 border-b font-semibold text-left">Date</th>
            <th className="py-2 px-4 border-b font-semibold text-left">Before</th>
            <th className="py-2 px-4 border-b font-semibold text-left">After</th>
          </tr>
        </thead>

        <tbody>
          {responseData.blood_glucose.date.map((date, index) => {
            const currentBefore = responseData.blood_glucose.before[index];
            const currentAfter = responseData.blood_glucose.after[index];

            // Skip row if both before and after are empty
            if (!currentBefore && !currentAfter) return null;

            const isFirstDate = prevDate !== date;
            prevDate = date;

            return (
              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition-all duration-200"
              >
                <td
                  className={`py-2 px-3 border-r text-gray-800 ${
                    isFirstDate ? "bg-sky-100 font-medium" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isFirstDate && (
                      <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    )}
                    <span>{date}</span>
                  </div>
                </td>

                <td
                  className={`py-2 px-4 border-r text-center ${getCellStyles(
                    currentBefore,
                    false
                  )}`}
                >
                  {currentBefore || "-"}
                </td>

                <td
                  className={`py-2 px-4 text-center ${getCellStyles(
                    currentAfter,
                    true
                  )}`}
                >
                  {currentAfter || "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default GlucoseLevel;
