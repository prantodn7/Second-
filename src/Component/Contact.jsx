import React from 'react';
import { BsChatSquareFill, BsFillTelephoneFill } from 'react-icons/bs';
import { IoChatbubbleEllipsesSharp } from 'react-icons/io5';
import contact from '../assets/public/contact.jpg'

const Contact = () => {
    return (
        <div className='flex-1 md:flex justify-center items-center gap-10 m-3 mt-10 ' id='Contact'>
            <div>
                <div className='mb-5 text-center md:text-start space-y-2'>
                    <h2 className='text-3xl text-amber-400 font-semibold'>Our Contact Us</h2>
                    <h1 className='text-4xl text-gray-700 font-semibold'>Easy to contact us</h1>
                    <p className='text-gray-500'>We always ready to help by providijng the best services for you. We beleive a good blace to live can make your life better</p>
                </div>


                <div className='  grid grid-cols-1 md:grid-cols-2 gap-8 shrink-0 mx-auto mb-8 m-8  '>
                    <div className='border border-gray-200   rounded p-3 duration-500 hover:scale-110 '>
                        <div className='flex items-center gap-3 mb-3 hover:mx-auto  '>
                            <h2 className='text-blue-600 bg-blue-100 p-4 text-2xl rounded'><BsFillTelephoneFill /></h2>
                            <div>
                                <h2 className='text-gray-700 font-bold text-xl'>Call</h2>
                                <p className='text-gray-500'>021 123 145 14</p>
                            </div>
                        </div>
                        <button className='bg-blue-100 duration-400 hover:scale-85 w-full  hover:bg-blue-700 hover:text-white text-blue-700 rounded py-2 px-3'>Call Now</button>
                    </div>
                    <div className='border border-gray-200  rounded p-3 duration-500 hover:scale-110'>
                        <div className='flex items-center gap-3 mb-3 hover:mx-auto '>
                            <h2 className='text-blue-600 bg-blue-100 p-4 text-2xl rounded'><IoChatbubbleEllipsesSharp /> </h2>
                            <div>
                                <h2 className='text-gray-700 font-bold text-xl'>Chat</h2>
                                <p className='text-gray-500'>021 123 145 14</p>
                            </div>
                        </div>
                        <button className='bg-blue-100 duration-400 hover:scale-85  w-full  hover:bg-blue-700 hover:text-white text-blue-700 rounded py-2 px-3'>Chat now</button>
                    </div>
                    <div className='border border-gray-200   rounded p-3 duration-500 hover:scale-110'>
                        <div className='flex items-center gap-3 mb-3 hover:mx-auto '>
                            <h2 className='text-blue-600 bg-blue-100 p-4 text-2xl rounded'><IoChatbubbleEllipsesSharp /></h2>
                            <div>
                                <h2 className='text-gray-700 font-bold text-xl'>Video Call</h2>
                                <p className='text-gray-500'>021 123 145 14</p>
                            </div>
                        </div>
                        <button className='bg-blue-100 duration-400 hover:scale-85 w-full  hover:bg-blue-700 hover:text-white text-blue-700 rounded py-2 px-3'>Video Call now</button>
                    </div>
                    <div className='border border-gray-200   rounded p-3 duration-500 hover:scale-110'>
                        <div className='flex items-center gap-3 mb-3 hover:mx-auto '>
                            <h2 className='text-blue-600 bg-blue-100 p-4 text-2xl rounded'><BsChatSquareFill /></h2>
                            <div>
                                <h2 className='text-gray-700 font-bold text-xl'>Message</h2>
                                <p className='text-gray-500'>021 123 145 14</p>
                            </div>
                        </div>
                        <button className='bg-blue-100 duration-400 hover:scale-85 w-full  hover:bg-blue-700 hover:text-white text-blue-700 rounded py-2 px-3'>Message now</button>
                    </div>
                </div>

            </div>
            <div>
                <img className='w-[500px] h-[480px] rounded-t-full border-6 border-gray-500 ' src={contact} alt="" />
            </div>

        </div>




    );
};

export default Contact;