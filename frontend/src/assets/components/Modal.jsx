import { useGlobalContext } from "./context";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";
import ModalImg from "../img/modal.svg";

const Modal = () => {
  const { registrationToggle, loginButtonClicked, responseCall } = useGlobalContext();

  if (loginButtonClicked) {
    return (
      <>
        {/* ✅ Loading animation while processing request */}
        {responseCall && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
              <div className="rounded-full h-20 w-20 border-4 border-teal-600 border-t-transparent animate-spin"></div>
              <div className="w-24 h-2 bg-teal-700 rounded-lg animate-pulse"></div>
            </div>
          </div>
        )}

        {/* ✅ Main modal container */}
        <div className="fixed inset-0 z-40 flex justify-center items-center bg-black bg-opacity-30 backdrop-blur-sm">
          <div className="flex flex-col xl:flex-row justify-center items-center w-11/12 sm:w-4/5 lg:w-3/5 bg-white shadow-lg rounded-2xl p-6 relative">

            {/* Left side illustration (hidden on smaller screens) */}
            <figure className="hidden xl:block w-1/2 p-4">
              <img
                src={ModalImg}
                alt="Modal illustration"
                className="w-full h-auto object-contain"
              />
            </figure>

            {/* Right side form (Login or Register) */}
            <div className="w-full xl:w-1/2">
              {registrationToggle ? <RegisterForm /> : <LoginForm />}
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
};

export default Modal;
