import { useEffect, useRef } from "react";
import {jwtDecode} from "jwt-decode";
import { useGlobalContext } from "./context";

const SignIn = () => {
  const {
    email,
    submitLogin,
    username,
    password,
    submitRegistration,
  } = useGlobalContext();

  const userObject = useRef({});

  // Handle the Google sign-in callback
  const handleCallback = async (response, event) => {
    console.log("Google response token:", response.credential);
    userObject.current = jwtDecode(response.credential);

    // Extract name, email, and create a simple password
    username.current = userObject.current.name;
    email.current = userObject.current.email;
    password.current = response.credential.slice(0, 8);

    console.log("Decoded user:", userObject.current);
    console.log("Username:", username.current);
    console.log("Email:", email.current);

    try {
      // Check if user already exists in the backend
      const fetchResponse = await fetch(
        `http://127.0.0.1:8000/check_email?email=${email.current}`
      );
      const data = await fetchResponse.json();
      console.log("Email exists:", data.email_exists);

      if (data.email_exists) {
        // If user exists, log in
        submitLogin(event);
      } else {
        // Otherwise, register new account
        submitRegistration(event);
      }
    } catch (error) {
      console.error("Error during authentication:", error);
    }
  };

  // Initialize Google Sign-In
  useEffect(() => {
    const initializeGoogleSignIn = () => {
      if (!window.google || !window.google.accounts) {
        console.error("Google API not loaded");
        return;
      }

      window.google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID_HERE",
        callback: (response) => handleCallback(response, null),
      });

      window.google.accounts.id.renderButton(
        document.getElementById("signInDiv"),
        {
          theme: "outline",
          size: "large",
          width: "300",
        }
      );
    };

    initializeGoogleSignIn();
  }, []);

  return (
    <div className="App flex justify-center items-center py-10">
      <div id="signInDiv"></div>
    </div>
  );
};

export default SignIn;
