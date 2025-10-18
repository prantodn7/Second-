import React from 'react';
import logo2 from '../assets/public/logo2.png'

const Footer = () => {
    return (
        <div className=' mb-5 m-3'>
            <div className='md:flex justify-between items-center space-y-5'>
                <div className='flex-col justify-center'>
                   <img src={logo2} className='w-30 mx-auto lg:mx-0' alt="" />
                   <p className='text-gray-500 w-[220px] mx-auto'>Our vision is to make all people
                    the best place to live for them</p>
                </div>
                <div className='text-center md:text-start'>
                    <h2 className='text-2xl font-bold'>Information</h2>
                    <p className='text-gray-500'>145 New York, FL 5467, USA</p>
                    <div className='flex gap-5 justify-center md:justify-start mt-3'>
                        <h4 className='hover:text-gray-500 cursor-pointer'>Property</h4>
                        <h4 className='hover:text-gray-500 cursor-pointer'>Services</h4>
                        <h4 className='hover:text-gray-500 cursor-pointer'>Product</h4>
                        <h4 className='hover:text-gray-500 cursor-pointer'>About</h4>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default Footer;