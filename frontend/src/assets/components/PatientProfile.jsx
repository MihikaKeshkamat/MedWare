import Calendar from "./Calendar";
import Sidebar from "./Sidebar";
import { useState, useEffect } from "react";
import Record from "./Record";
import BP_chart from "./BP_chart";
import LogModal from "./LogModal";
import BP_Log from "./BP_Log";
import ProfileModal from "./ProfileModal";
import GlucoseLevel from "./GlucoseLevel";
import Sugar_chart from "./Sugar_chart";
import Personal from "./Personal";
import MedicalHistory from "./MedicalHistory";
import ConsumptionModal from "./ConsumptionModal";

const PatientProfile = ({ responseData }) => {
  const [record, setRecord] = useState(false);
  const [logModal, setLogModal] = useState(false);
  const [profileModal, setProfileModal] = useState(false);
  const [consumptionModal, setConsumptionModal] = useState(false);

  const { first_name, height, weight, last_name } = responseData;
  const [bmi, setBmi] = useState(0);
  const [bmiColor, setBmiColor] = useState("");

  // 🧮 Calculate BMI and set color category
  useEffect(() => {
    const calculateBMI = () => {
      const heightInMeters = height / 100;
      if (!heightInMeters || !weight) return;

      const bmiValue = weight / (heightInMeters * heightInMeters);
      setBmi(bmiValue);

      if (bmiValue < 18.5) setBmiColor("bg-purple-400");
      else if (bmiValue < 24.9) setBmiColor("bg-blue-400");
      else if (bmiValue < 29.9) setBmiColor("bg-orange-400");
      else setBmiColor("bg-red-500");
    };

    calculateBMI();
  }, [height, weight]);

  // 🩺 If it's a new patient, show nothing yet
  if (responseData.new_patient) {
    return null;
  }

  return (
    <div className="profile flex flex-col items-center justify-center">
      {Object.keys(responseData).length > 0 ? (
        <>
          <div className="w-full flex flex-wrap justify-center gap-2">
            {/* Sidebar */}
            <div className="bg-gray-800 w-5/6 md:p-2 sm:w-1/6 lg:w-1/6 rounded-md text-white">
              <Sidebar
                setRecord={setRecord}
                setLogModal={setLogModal}
                setProfileModal={setProfileModal}
                setConsumptionModal={setConsumptionModal}
              />
            </div>

            {/* Main Dashboard */}
            <div className="sm:h-screen w-5/6 sm:w-4/6 flex flex-col gap-3">
              {/* Greeting and BMI */}
              <div className="md:pt-6 p-4 bg-white rounded-md flex flex-col md:flex-row justify-between items-center shadow">
                <div className="text-center md:text-left md:w-1/2 text-2xl font-semibold text-gray-800">
                  <p>Hi, {first_name + " " + last_name}</p>
                  <p>Check your</p>
                  <p>Health!</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-lg md:text-xl font-semibold">BMI</p>
                  <div
                    className={`${bmiColor} w-16 h-12 rounded-lg flex items-center justify-center text-white font-bold`}
                  >
                    {bmi.toFixed(1)}
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="charts-container w-full flex flex-wrap gap-3 justify-between">
                <div className="w-full sm:w-[48%] bg-white rounded-md shadow p-2">
                  <BP_chart chartData={responseData.bp_log} />
                </div>
                <div className="w-full sm:w-[48%] bg-white rounded-md shadow p-2">
                  <Sugar_chart chartData={responseData.blood_glucose} />
                </div>
              </div>

              {/* Personal Info */}
              <div className="my-3 w-full rounded-md shadow bg-white">
                <Personal responseData={responseData} />
              </div>
            </div>

            {/* Right Section: Calendar + History + Logs */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4 p-2">
              <div className="flex flex-wrap lg:flex-nowrap justify-center gap-4">
                <div className="flex w-5/6 sm:w-3/5 md:w-1/2 border rounded-md p-2 bg-white shadow">
                  <Calendar />
                </div>
                <div className="w-5/6 sm:w-3/5 md:w-1/2 bg-gray-50 rounded-md shadow">
                  <MedicalHistory data={responseData.medical_history} />
                </div>
              </div>

              {/* Logs Section */}
              <div className="flex flex-wrap justify-center gap-4">
                <div className="w-5/6 h-96 md:w-[48%] bg-white rounded-md shadow p-2">
                  <h2 className="font-semibold text-lg md:text-2xl mb-2">
                    Glucose
                  </h2>
                  <div className="flex-grow bg-gray-50 overflow-y-auto h-80 rounded-md">
                    <GlucoseLevel responseData={responseData} />
                  </div>
                </div>

                <div className="w-5/6 h-96 md:w-[48%] bg-white rounded-md shadow p-2">
                  <h2 className="font-semibold text-lg md:text-2xl mb-2">
                    Blood Pressure
                  </h2>
                  <div className="flex-grow bg-gray-50 overflow-y-auto h-80 rounded-md">
                    <BP_Log responseData={responseData} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Modals */}
          <Record setRecord={setRecord} record={record} />
          <LogModal setLogModal={setLogModal} logModal={logModal} />
          <ProfileModal
            setProfileModal={setProfileModal}
            profileModal={profileModal}
          />
          <ConsumptionModal
            consumptionModal={consumptionModal}
            setConsumptionModal={setConsumptionModal}
          />
        </>
      ) : (
        <p className="text-center text-gray-600 text-lg mt-10">
          Loading patient data...
        </p>
      )}
    </div>
  );
};

export default PatientProfile;
