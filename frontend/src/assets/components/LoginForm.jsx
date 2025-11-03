import { useGlobalContext } from "./context";
import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import cancelIcon from "../img/cross icon.svg";
import SignIn from "./GoogleSignIn";

const LoginForm = () => {
  const [errorDisplay, setErrorDisplay] = useState("");
  const { email, password, submitLogin, closeModal, error } = useGlobalContext();
  const [user_email, setUserEmail] = useState("");
  const [user_password, setUserPassword] = useState("");

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg w-80 sm:w-96">
      {/* Close Button */}
      <div className="flex justify-end mb-3">
        <button onClick={closeModal} className="hover:scale-105 transition-transform">
          <img src={cancelIcon} alt="close" className="w-5 h-5" />
        </button>
      </div>

      {/* Form Content */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-3xl font-semibold text-gray-700">Hello Again!</h2>
          <p className="text-gray-500 text-center text-sm">
            Welcome back! You've been missed.
          </p>
        </div>

        {/* Login Form */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setErrorDisplay(error.current);
            submitLogin(event);
          }}
          className="flex flex-col gap-4"
        >
          <TextField
            id="FormBasicEmail"
            label="Email"
            variant="outlined"
            value={user_email}
            onChange={(event) => {
              setUserEmail(event.target.value);
              email.current = event.target.value;
            }}
            helperText="We'll never share your email."
            color="success"
            required
            fullWidth
          />

          <TextField
            id="FormBasicPassword"
            label="Password"
            type="password"
            variant="outlined"
            value={user_password}
            onChange={(event) => {
              setUserPassword(event.target.value);
              password.current = event.target.value;
            }}
            color="success"
            required
            fullWidth
          />

          <Button
            variant="outlined"
            color="primary"
            type="submit"
            className="hover:scale-105 transition-transform"
          >
            Login
          </Button>

          {errorDisplay && (
            <p className="text-red-500 text-sm text-center">{errorDisplay}</p>
          )}

          {/* Google Sign-In */}
          <div className="flex justify-center mt-3">
            <SignIn />
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
