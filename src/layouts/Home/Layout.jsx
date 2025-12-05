import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../../Pages/Shared/NavBar/Navbar';
import Footer from '../../Pages/Shared/Footer/Footer';

const Layout = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Layout;