import React, { useState, useContext, useEffect, useRef } from "react";
import axios from "axios";

const AppContext = React.createContext();

// ✅ Configure Axios defaults
axios.defaults.xsrfCookieName = "csrftoken";
axios.defaults.xsrfHeaderName = "X-CSRFToken";
axios.defaults.withCredentials = true;

const client = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

const AppProvider = ({ children }) => {
  // 🔹 List of symptoms for the disease predictor
  const options = [
    "Itching", "Skin rash", "Shivering", "Chills", "Joint pain", "Stomach pain", "Acidity",
    "Ulcers on tongue", "Muscle wasting", "Vomiting", "Burning micturition", "Spotting urination",
    "Fatigue", "Weight gain", "Anxiety", "Cold hands and feet", "Mood swings", "Weight loss",
    "Restlessness", "Lethargy", "Patches in throat", "Irregular sugar level", "Cough", "High fever",
    "Sunken eyes", "Breathlessness", "Sweating", "Dehydration", "Indigestion", "Headache",
    "Yellowish skin", "Dark urine", "Nausea", "Loss of appetite", "Pain behind the eyes", "Back pain",
    "Constipation", "Abdominal pain", "Diarrhea", "Mild fever", "Yellow urine", "Yellowing of eyes",
    "Acute liver failure", "Fluid overload", "Swelling of stomach", "Swelled lymph nodes", "Malaise",
    "Blurred and distorted vision", "Phlegm", "Throat irritation", "Redness of eyes", "Sinus pressure",
    "Runny nose", "Congestion", "Chest pain", "Weakness in limbs", "Fast heart rate",
    "Pain during bowel movements", "Pain in anal region", "Bloody stool", "Irritation in anus",
    "Neck pain", "Dizziness", "Cramps", "Bruising", "Obesity", "Swollen legs", "Swollen blood vessels",
    "Puffy face and eyes", "Enlarged thyroid", "Brittle nails", "Swollen extremities",
    "Excessive hunger", "Extra-marital contacts", "Drying and tingling lips", "Slurred speech",
    "Knee pain", "Hip joint pain", "Muscle weakness", "Stiff neck", "Swelling joints",
    "Movement stiffness", "Spinning movements", "Loss of balance", "Unsteadiness",
    "Weakness of one body side", "Loss of smell", "Bladder discomfort", "Foul smell of urine",
    "Continuous feel of urine", "Passage of gases", "Internal itching", "Toxic look",
    "Depression", "Irritability", "Muscle pain", "Altered sensorium", "Red spots over body",
    "Belly pain", "Abnormal menstruation", "Dischromic patches", "Watering from eyes",
    "Increased appetite", "Polyuria", "Family history", "Mucoid sputum", "Rusty sputum",
    "Lack of concentration", "Visual disturbances", "Receiving blood transfusion",
    "Receiving unsterile injections", "Coma", "Stomach bleeding", "Distention of abdomen",
    "History of alcohol consumption", "Blood in sputum", "Prominent veins on calf",
    "Palpitations", "Painful walking", "Pus-filled pimples", "Blackheads", "Scarring",
    "Skin peeling", "Silver-like dusting", "Small dents in nails", "Inflammatory nails",
    "Blister", "Red sore around nose", "Yellow crust oozing",
  ];

  // 🔹 State management
  const [currentUser, setCurrentUser] = useState(false);
  const [responseCall, setResponseCall] = useState(false);
  const [registrationToggle, setRegistrationToggle] = useState(false);
  const [loginButtonClicked, setLoginButtonClicked] = useState(false);

  const email = useRef("");
  const username = useRef("");
  const password = useRef("");
  const error = useRef("");

  const [age, setAge] = useState("");
  const [medicalhistory, setMedicalHistory] = useState([]);
  const [sex, setSex] = useState("");

  const url = "http://127.0.0.1:8000/patient";
  const [data, setData] = useState({});
  const [formData, setFormData] = useState({
    bp_log: { date: [], high: [], low: [] },
    blood_glucose: { date: [], before: [], after: [] },
  });

  // 🔹 Check if user is logged in
  useEffect(() => {
    client
      .get("/user")
      .then(() => setCurrentUser(true))
      .catch(() => setCurrentUser(false));
  }, []);

  // 🔹 Switch between Login and Register forms
  function update_form_btn() {
    const btn = document.getElementById("form_btn");
    if (registrationToggle) {
      btn.innerHTML = "Register";
      setRegistrationToggle(false);
    } else {
      btn.innerHTML = "Log in";
      setRegistrationToggle(true);
    }
    setLoginButtonClicked(true);
  }

  function closeModal() {
    setLoginButtonClicked(false);
  }

  // 🔹 Registration flow
  async function submitRegistration(e) {
    if (e) e.preventDefault();
    setResponseCall(true);
    try {
      await client.post("/register", {
        email: email.current,
        username: username.current,
        password: password.current,
      });
      // Auto login after registration
      await client.post("/login", {
        email: email.current,
        password: password.current,
      });
      setCurrentUser(true);
    } catch (err) {
      console.error("Registration failed:", err);
    } finally {
      setResponseCall(false);
    }
  }

  // 🔹 Login flow
  async function submitLogin(e) {
    if (e) e.preventDefault();
    setResponseCall(true);
    try {
      await client.post("/login", {
        email: email.current,
        password: password.current,
      });
      setCurrentUser(true);
      error.current = "";
    } catch (err) {
      console.error("Login failed:", err);
      error.current = "Wrong email or password. Please try again.";
    } finally {
      setResponseCall(false);
    }
  }

  // 🔹 Logout flow
  async function submitLogout() {
    try {
      await client.post("/logout");
      setCurrentUser(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  // 🔹 Handle input for patient registration form
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === "medical_history" || name === "current_med") {
      const arrValue = value.split(",").map((v) => v.trim());
      setFormData((prev) => ({ ...prev, [name]: arrValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🔹 Handle dashboard profile updates
  const handleDashboardChange = (event) => {
    const { name, value } = event.target;
    if (name === "medical_history" || name === "current_med") {
      const arrValue = value.split(",").map((v) => v.trim());
      setData((prev) => ({ ...prev, [name]: arrValue }));
    } else {
      setData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🔹 Submit new patient form
  const handleFormSubmit = async (event) => {
    event.preventDefault();
    try {
      const updated = { ...formData, new_patient: false };
      await axios.put(url, updated, { withCredentials: true });
      await fetchData();
    } catch (err) {
      console.error("Error submitting patient form:", err);
    }
  };

  // 🔹 Submit dashboard profile edits
  const handleDashboardSubmit = async (event) => {
    event.preventDefault();
    try {
      await axios.put(url, data, { withCredentials: true });
      await fetchData();
    } catch (err) {
      console.error("Error updating dashboard:", err);
    }
  };

  // 🔹 Fetch patient dashboard data
  const fetchData = async () => {
    try {
      const response = await axios.get(url);
      setData(response.data);
      console.log("Fetched patient data:", response.data);
    } catch (err) {
      console.error("Error fetching patient data:", err);
    }
  };

  return (
    <AppContext.Provider
      value={{
        update_form_btn,
        submitRegistration,
        submitLogin,
        submitLogout,
        currentUser,
        setCurrentUser,
        registrationToggle,
        setRegistrationToggle,
        email,
        username,
        password,
        age,
        setAge,
        medicalhistory,
        setMedicalHistory,
        sex,
        setSex,
        loginButtonClicked,
        setLoginButtonClicked,
        closeModal,
        options,
        handleInputChange,
        formData,
        setFormData,
        handleFormSubmit,
        url,
        data,
        setData,
        fetchData,
        handleDashboardSubmit,
        handleDashboardChange,
        error,
        responseCall,
        setResponseCall,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// ✅ Custom hook for easy access
export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
