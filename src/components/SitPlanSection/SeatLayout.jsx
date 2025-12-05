import React, { useState } from "react";
import { PiSteeringWheelLight } from "react-icons/pi";
import { LuArmchair } from "react-icons/lu";

const seats = [
  { row: "A", numbers: ["A1", "A2", "A3", "A4"] },
  { row: "B", numbers: ["B1", "B2", "B3", "B4"] },
  { row: "C", numbers: ["C1", "C2", "C3", "C4"] },
  { row: "D", numbers: ["D1", "D2", "D3", "D4"] },
  { row: "E", numbers: ["E1", "E2", "E3", "E4"] },
  { row: "F", numbers: ["F1", "F2", "F3", "F4"] },
  { row: "G", numbers: ["G1", "G2", "G3", "G4"] },
  { row: "H", numbers: ["H1", "H2", "H3", "H4"] },
  { row: "I", numbers: ["I1", "I2", "I3", "I4"] },
  { row: "J", numbers: ["J1", "J2", "J3", "J4"] },
];

export default function SeatLayout() {
  const [selected, setSelected] = useState([]); 

  const toggleSeat = (seat) => {
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  return (
    <div className="flex flex-2 justify-center ">
      <div className="p-6 w-full flex-1 max-w-md bg-white rounded-l-xl  ">
      <h2 className="text-lg font-semibold mb-4">Select Your Seat</h2>

     
      <div className="flex items-center   gap-30 border-t-2 border-dashed border-b-2 border-gray-400  mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded text-gray-500 "><LuArmchair /></div>
          <span className="text-sm">Available</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded text-green-500 "><LuArmchair /></div>
          <span className="text-sm  text-green-500">Selected</span>
        </div>
      </div>

     
      <div className="flex justify-end mb-4 mr-21">
        <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
          <PiSteeringWheelLight />
        </div>
      </div>

      
      <div className="space-y-3">
        {seats.map((row) => (
          <div key={row.row} className="flex items-center gap-4">
            
            <span className="w-6 font-semibold">{row.row}</span>

            
            <div className="flex gap-4">
              {row.numbers.map((seat,index) => {
                const active = selected.includes(seat);

                return (
                  <React.Fragment>
                    <button
                onClick={() => toggleSeat(seat)}
                className={`
                  w-12 h-10 rounded-lg border text-sm font-medium
                  flex items-center justify-center
                  ${active ? "bg-green-500 text-white" : "bg-gray-100"}
                `}
              >
                {seat}
              </button>

              
              {(index + 1) % 2 === 0 && index !== row.numbers.length - 1 && (
                <div className="w-4" /> 
              )}
                  </React.Fragment>
                  
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="border border-dashed border-gray-400"></div>


     <div className="w-full max-w-sm   flex-1 rounded-r-xl p-5 bg-white ">

      
      <h2 className="text-xl font-semibold mb-4">Select Your Seat</h2>

      
      <div className="border rounded-lg p-4 space-y-3">

        
        <div className="grid grid-cols-3 text-gray-500 text-sm font-semibold pb-2 border-b">
          <span>Seat <span className="text-green-600">2</span></span>
          <span className="text-center">Class</span>
          <span className="text-right">Price</span>
        </div>

        
        {[1, 2].map((i) => (
          <div key={i} className="grid grid-cols-3 py-1 text-sm">
            <span>C2</span>
            <span className="text-center">Economy</span>
            <span className="text-right">550</span>
          </div>
        ))}

        
        <div className="flex justify-between font-semibold border-t pt-3">
          <span>Total Price</span>
          <span>BDT 1100</span>
        </div>

        
        <div className="flex items-center gap-2 mt-2">
          <input 
            type="text" 
            placeholder="Have any coupon?"
            className="flex-1 border rounded-lg px-3 py-2 text-sm"
          />
          <button className="bg-green-500 btn text-white px-4 py-2 text-sm rounded-lg">
            Apply
          </button>
        </div>

       
        <div className="flex justify-between font-semibold border-t pt-3">
          <span>Grand Total</span>
          <span>BDT 1100</span>
        </div>
      </div>


      
      <div className="mt-5 space-y-4">
        <div>
          <label className="font-semibold text-sm">Passenger Name*</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border rounded-lg px-3 py-2 mt-1"
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Phone Number*</label>
          <input
            type="text"
            placeholder="Enter your phone number"
            className="w-full border rounded-lg px-3 py-2 mt-1"
          />
        </div>

        <div>
          <label className="font-semibold text-sm">Email ID</label>
          <input
            type="email"
            placeholder="Enter your email id"
            className="w-full border rounded-lg px-3 py-2 mt-1"
          />
        </div>
      </div>

      {/* Next Button */}
      <button className="w-full btn bg-green-500 text-white py-3 rounded-xl mt-4 text-lg font-semibold">
        Next
      </button>

      {/* Footer Links */}
      <div className="flex justify-between text-xs text-gray-500 mt-4">
        <span className="underline">Terms and Conditions</span>
        <span className="underline">Cancellation Policy</span>
      </div>
    </div>
  
    </div>
  );
}
