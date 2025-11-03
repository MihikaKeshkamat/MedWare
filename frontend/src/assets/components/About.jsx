import patternImg from "../img/pattern.svg";

const About = () => {
  return (
    <div id="about" className="w-full flex justify-center mt-10">
      <div className="about-container flex flex-col-reverse md:flex-row items-center justify-center max-w-6xl mx-auto p-6">
        
        {/* Left section: Text */}
        <div className="hero flex flex-col justify-center md:w-1/2 space-y-6">
          <div className="hero-text text-3xl text-center md:text-left font-bold text-gray-800">
            About Medware
          </div>

          <div className="hero-stanza lg:text-lg text-gray-600 flex items-center text-center md:text-left">
            Your one-stop healthcare provider. Our innovative medical platform 
            and disease predictor offer personalized insights into your health.
            Convenient doctor consultations and a range of healthcare services 
            are just a click away. Experience the difference in care, powered by 
            compassion and advanced technologies with Medware.
          </div>
        </div>

        {/* Right section: Image */}
        <div className="img-wrapper w-80 mb-5 md:w-1/3 flex justify-center">
          <img 
            src={patternImg} 
            alt="hero-pattern" 
            className="block w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
