import { useGlobalContext } from "./context";
import { TextField, Button } from "@mui/material";
import cancelIcon from "../img/cross icon.svg";
import { useState } from "react";
import SignIn from "./GoogleSignIn";

const RegisterForm = () => {
  const { submitRegistration, email, username, password, closeModal } = useGlobalContext();
  const [user_email, setUserEmail] = useState("");
  const [user_username, setUserUsername] = useState("");
  const [user_password, setUserPassword] = useState("");
  const [emailExists, setEmailExists] = useState("");

  // Regular expression for password validation
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

  const isPasswordValid = (password) => passwordRegex.test(password);

  // Handle registration submit
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!isPasswordValid(user_password)) {
      setEmailExists("Password must include a letter, a number, and a special character.");
      return;
    }

    try {
      const fetchResponse = await fetch(
        `http://127.0.0.1:8000/check_email?email=${user_email}`
      );
      const data = await fetchResponse.json();

      if (data.email_exists) {
        setEmailExists("Email already exists");
      } else {
        submitRegistration(event);
      }
    } catch (error) {
      console.error("Error checking email:", error);
      setEmailExists("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="p-4 flex flex-col justify-center items-center bg-white rounded-xl shadow-lg w-80 sm:w-96">
      {/* Close Button */}
      <div className="flex justify-end w-full mb-2">
        <button onClick={closeModal}>
          <img src={cancelIcon} alt="close" className="w-5 h-5 hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Header */}
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-3xl font-semibold text-center text-gray-800">
          Sign Up Now!
        </h2>
        <p className="text-center text-gray-600 text-sm">
          Access personalized healthcare services
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-4 mt-4 w-full">
        {/* Email Field */}
        <TextField
          id="FormBasicEmail"
          label="Email"
          variant="outlined"
          value={user_email}
          onChange={(event) => {
            setUserEmail(event.target.value);
            setEmailExists("");
            email.current = event.target.value;
          }}
          color="success"
          required
        />
        {emailExists && (
          <p className="text-red-500 text-sm text-center">{emailExists}</p>
        )}

        {/* Username Field */}
        <TextField
          id="FormBasicUsername"
          label="Username"
          variant="outlined"
          value={user_username}
          onChange={(event) => {
            setUserUsername(event.target.value);
            username.current = event.target.value;
          }}
          color="success"
          required
        />

        {/* Password Field */}
        <TextField
          id="FormBasicPassword"
          label="Password"
          variant="outlined"
          type="password"
          value={user_password}
          onChange={(event) => {
            setUserPassword(event.target.value);
            password.current = event.target.value;
          }}
          color={isPasswordValid(user_password) ? "success" : "error"}
          required
        />

        {/* Password Instructions */}
        {!isPasswordValid(user_password) && user_password.length > 0 && (
          <p className="text-gray-500 font-medium text-xs text-center">
            Password must be at least 8 characters long, contain 1 letter, 1 digit, and 1 special character.
          </p>
        )}

        {/* Submit Button */}
        <Button variant="outlined" color="primary" type="submit">
          Submit
        </Button>

        {/* Google Sign-In */}
        <SignIn />
      </form>
    </div>
  );
};

export default RegisterForm;
