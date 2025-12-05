import React from "react";
import Bus from "../../assets/Rectangle3.png";

const Hero = () => {
  return (
    <div className="hero h-[550px] flex flex-col justify-center items-center ">
      <p className="font-bold text-base-100 text-4xl w-2xl text-center mb-5">
        End End-to-End Travel with <br />
        <span className="text-green-500"> P Paribahan </span>
      </p>
      <p className="text-base-100 text-center mb-10">Yes, you can run unit tests and view the results directly within the app. The <br/>integrated testing features allow for a streamlined .</p>

      <button className="btn font-bold bg-green-500 p-6 rounded-lg border-none">Buy Ticket</button>
    </div>
  );
};

export default Hero;
