import React from "react";
import { useGlobalContext } from "./context";
import { useNavigate } from "react-router-dom";

const LoginBtn = () => {
  const { submitLogout, update_form_btn, currentUser } = useGlobalContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Perform logout and redirect to homepage
    submitLogout();
    navigate("/");
  };

  // If user is logged in, show logout button
  if (currentUser) {
    return (
      <button
        onClick={handleLogout}
        className="px-4 py-2 text-gray-700 font-medium hover:text-red-600 transition-all"
      >
        Log out
      </button>
    );
  }

  // Otherwise show Register/Login button
  return (
    <button
      id="form_btn"
      onClick={update_form_btn}
      className="flex justify-center w-full md:w-fit md:justify-start px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-all"
    >
      Register / Login
    </button>
  );
};

export default LoginBtn;
