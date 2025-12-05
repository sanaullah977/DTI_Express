import React from 'react';
import logo from '../../assets/Site_logo.PNG'

const Logo = () => {
    return (
        <div className='flex items-center'>
            {/* <img className='h-14 rounded-2xl' src={logo} alt="" /> */}
            <span className='font-extrabold text-3xl'>P_Ticket</span>
            
        </div>
    );
};

export default Logo;