import React from 'react';
import SeatLayout from '../SitPlanSection/SeatLayout';
import Bus from '../../assets/bus.png'
import { LuArmchair } from "react-icons/lu";
import chair from '../../assets/tabler-icon-armchair.png'

const BookingSection = () => {
    return (
        <div className='bg-gray-100 p-10 rounded-t-4xl border-t-2 border-green-200 '>

           <div className='text-center mb-15 mt-10'>
             <h1 className='font-bold text-3xl'>P.H Paribahan</h1>
            <p className='text-gray-500 mt-8'>Yes, you can run unit tests and view the results directly within the app. The integrated <br/> testing features allow for a streamlined .</p>
           </div>

           <div className="w-[1000px] h-[300px] bg-white rounded-3xl mb-10 flex items-center px-10 gap-6 mx-auto">
          <div className="flex flex-col justify-center  flex-1">
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-5'>
                   <img src={Bus} alt="" />
                    <span>
                        <h3 className='font-bold text-2xl'>Greenline Paribahan</h3>
                        <p className='text-gray-500'>Coach-009-WEB ! AC_Business</p>
                    </span>
                </div>

                <h4 className='text-green-500 flex items-center gap-2 bg-green-100 p-4 rounded-xl'><img src={chair} alt="" />40 Seats Left</h4>
            </div>
          </div>

          <div>

            


          </div>

          <div className="relative flex items-center justify-center w-12 h-full">
            <div className="border-l-2 border-green-300 border-dashed h-full"></div>

            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gray-100"></div>

            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gray-100"></div>
          </div>

          <div className="flex flex-col justify-center  text-center">
            <h2 className="text-2xl font-bold tracking-wide ">550 TAKA</h2>
            <p className="text-gray-400 text-sm mt-1 font-semibold ">Per Seat</p>
          </div>
        </div>
           
            <SeatLayout></SeatLayout>
           
            
        </div>
    );
};

export default BookingSection;