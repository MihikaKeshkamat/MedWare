import React from "react";
import hero_img from "../img/hero-img.svg";
import Button from "@mui/material/Button";
import { useGlobalContext } from "./context";

const Hero = () => {
  const { setLoginButtonClicked, setRegistrationToggle } = useGlobalContext();

  return (
    <section className="w-4/5 mx-auto flex flex-col lg:flex-row justify-between items-center pt-16 lg:pt-24 gap-10">
      {/* Text Section */}
      <div className="hero flex flex-col text-center lg:text-left lg:w-1/2 space-y-5">
        <h1 className="hero-text text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Your Healthcare, Simplified
        </h1>

        <p className="hero-stanza text-lg lg:text-xl text-gray-700">
          Experience optimal health with simplified solutions — just a click away!
        </p>

        <div className="hero-btn-container flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mt-4">
          <Button
            variant="outlined"
            color="primary"
            className="hover:scale-105 w-36 h-12 transition-transform duration-300"
            onClick={() => {
              setRegistrationToggle(true);
              setLoginButtonClicked(true);
            }}
          >
            Join Us!
          </Button>

          <Button
            variant="outlined"
            color="success"
            className="hover:scale-105 w-48 h-12 transition-transform duration-300"
            onClick={() => {
              setLoginButtonClicked(true);
              setRegistrationToggle(false);
            }}
          >
            Already a member?
          </Button>
        </div>
      </div>

      {/* Image Section */}
      <div className="img-wrapper w-72 sm:w-96 lg:w-1/2 flex justify-center">
        <img
          src={hero_img}
          alt="hero-illustration"
          className="block w-full h-auto object-contain"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default Hero;
