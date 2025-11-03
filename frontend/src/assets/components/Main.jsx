import React from "react";
import Modal from "./Modal";
import { useGlobalContext } from "./context";
import Hero from "./Hero";
import Services from "./Services";
import About from "./About";
import DpWindow from "./dpWindow";

const Main = () => {
  const { currentUser } = useGlobalContext();

  // If the user is not logged in, show the marketing / landing page
  if (!currentUser) {
    return (
      <main className="flex flex-col items-center min-h-screen px-4 md:px-8 pt-20">
        <Hero />
        <Services />
        <About />
        <Modal />
      </main>
    );
  }

  // If the user is logged in, show the Disease Prediction dashboard window
  return (
    <main className="flex flex-col items-center min-h-screen pt-24 bg-gray-50 w-full">
      <DpWindow />
    </main>
  );
};

export default Main;
