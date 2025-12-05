import React from "react";
import people from "../../assets/people.png";
import Ticket from "../../assets/Vector.png";
import Bus from "../../assets/tabler-icon-bus-stop.png"

const Review = () => {
  return (
    <div className="flex  justify-evenly">
      <div className="flex items-center gap-3 rounded-2xl bg-white   border-b-2 border-green-400 p-5 px-10">
        <img className="h-14" src={people} alt="" />
        <div className="text-center">
          <h3 className="font-bold text-3xl mb-1">500K+</h3>
          <p className="text-sm text-gray-500">Registered users</p>

        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-white  justify-center border-b-2 border-green-400 p-5 px-10">
        <img className="h-10" src={Ticket} alt="" />
        <div className="text-center">
          <h3 className="font-bold text-3xl mb-1">500K+</h3>
          <p className="text-sm text-gray-500">Registered users</p>

        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-white  justify-center border-b-2 border-green-400 p-5 px-10">
        <img className="h-14" src={Bus } alt="" />
        <div className="text-center">
          <h3 className="font-bold text-3xl mb-1">500K+</h3>
          <p className="text-sm text-gray-500">Registered users</p>

        </div>
      </div>
    </div>
  );
};

export default Review;
