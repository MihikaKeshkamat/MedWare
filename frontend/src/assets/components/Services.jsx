import { Button } from "@mui/material";
import servicesImg from "../img/services-img.svg";
import diseasePredImg from "../img/diseasepredictor.svg";
import { useGlobalContext } from "./context";

const Services = () => {
  const { setLoginButtonClicked } = useGlobalContext();

  return (
    <>
      <div id="services" className="w-full flex flex-col items-center bg-gray-50 py-10">
        {/* --- Healthcare Assistance Section --- */}
        <div className="services-container flex flex-col-reverse lg:flex-row items-center justify-center w-4/5 gap-10 py-10">
          <div className="text-section flex flex-col justify-center text-center lg:text-left w-full lg:w-1/2">
            <h2 className="text-3xl lg:text-5xl font-semibold text-gray-800 mb-4">
              Access Quality Healthcare Anytime, Anywhere
            </h2>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-4">
              Medware provides you with all your go-to healthcare services at the ease of your device — 
              from any location! Stay connected, track your health, and consult professionals in one place.
            </p>
          </div>

          <div className="img-wrapper w-full lg:w-1/2 flex justify-center">
            <img
              src={servicesImg}
              alt="Healthcare services illustration"
              className="block w-4/5 md:w-3/4 lg:w-full"
            />
          </div>
        </div>

        {/* --- Disease Predictor Section --- */}
        <div className="disease-predictor flex flex-col lg:flex-row items-center justify-center w-4/5 gap-10 py-10">
          <div className="img-wrapper w-full lg:w-1/2 flex justify-center">
            <img
              src={diseasePredImg}
              alt="Disease predictor illustration"
              className="block w-4/5 md:w-3/4 lg:w-full"
            />
          </div>

          <div className="text-section flex flex-col justify-center text-center lg:text-left w-full lg:w-1/2">
            <h2 className="text-3xl lg:text-5xl font-semibold text-gray-800 mb-4">
              Feeling Low?
            </h2>
            <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-6">
              Use our built-in <span className="font-semibold text-teal-700">Disease Predictor</span> 
              to analyze your symptoms and receive recommended medical assistance — instantly.
            </p>

            <div className="hero-btn-container flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="outlined"
                color="secondary"
                className="hover:scale-105 w-full sm:w-60 h-12 sm:h-14 transition-transform"
                onClick={() => {
                  setLoginButtonClicked(true);
                }}
              >
                Disease Predictor
              </Button>
              <Button
                variant="outlined"
                color="primary"
                className="hover:scale-105 w-full sm:w-60 h-12 sm:h-14 transition-transform"
                onClick={() => {
                  setLoginButtonClicked(true);
                }}
              >
                Contact Doctor
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
