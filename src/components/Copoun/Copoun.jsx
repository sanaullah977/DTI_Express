import React from "react";

const Copoun = () => {
  return (
    <div className="py-10">
      <h1 className="flex justify-center font-bold text-3xl py-10">
        Best offers for you
      </h1>

      <div className="flex justify-around ">
        <div className="w-[500px] h-[200px] bg-[#FFBF0F] rounded-3xl flex items-center px-10 gap-6 relative">
          <div className="flex flex-col justify-center flex-1">
            <h2 className="text-3xl font-extrabold">15% OFF</h2>
            <p className="text-base mt-1">on your next purchase</p>
            <p className="text-sm text-gray-700 mt-2">use by January 2024</p>
          </div>

          <div className="relative flex items-center justify-center w-12 h-full">
            <div className="border-l-2 border-white border-dashed h-full"></div>

            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white"></div>

            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white"></div>
          </div>

          <div className="flex flex-col justify-center  text-center">
            <h2 className="text-2xl font-bold tracking-wide">NEW15</h2>
            <p className="text-gray-700 text-sm mt-1">Coupon Code</p>
          </div>
        </div>

        <div className="w-[500px] h-[200px] bg-[#F78C9C] rounded-3xl flex items-center px-10 gap-6 relative">
          <div className="flex flex-col justify-center flex-1">
            <h2 className="text-3xl font-extrabold">25% OFF</h2>
            <p className="text-base mt-1">on your next purchase</p>
            <p className="text-sm text-gray-700 mt-2">use by January 2024</p>
          </div>

          <div className="relative flex items-center justify-center w-12 h-full">
            <div className="border-l-2 border-white border-dashed h-full"></div>

            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white"></div>

            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white"></div>
          </div>

          <div className="flex flex-col justify-center  text-center">
            <h2 className="text-2xl font-bold tracking-wide">COUPLE20</h2>
            <p className="text-gray-700 text-sm mt-1">Coupon Code</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Copoun;
