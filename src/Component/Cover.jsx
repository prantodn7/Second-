import React from 'react';
import Navbar from './Navbar';
import hero from '../assets/public/hero-image.png'
import { TiLocation } from 'react-icons/ti';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const Cover = () => {
    return (
        <div className='min-h-screen bg-radial-[at_2%_1%] from-white to-zinc-900 to-30% mb-4 bg-cover bg-center flex items-center w-full overflow-hidden'>
            <Navbar></Navbar>
            <div className='flex flex-wrap mx-auto justify-between items-center gap-10 mt-20 '>
                <div className='py-4 px-6 w-[400px] md:w-[500px] mt-5 space-y-3 '>
                    <motion.div
                    initial={{ opacity: 0, b:50 }}
                    transition={{ duration: 1 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    >
                        <h2 className='text-4xl   text-white md:text-6xl  font-semibold py-3 '>Discover <br />  Most Suitable <br /> Property</h2>
                        <p className='text-gray-300'>Find a variety of properties that suit you very easilty Forget all difficulties in finding a residence for you</p>
                    </motion.div>
                    <div className='py-6 '>
                        <span className=' absolute mt-4 ml-3 text-blue-400 text-3xl z-1'><TiLocation /></span>
                        <input type="text" className='absolute bg-white py-5 rounded w-[420px] px-10 flex items-center' />
                        <button className=' relative ml-80 mt-3 r-0 duration-300 transform cursor-pointer hover:scale-115 px-5 py-2  text-white rounded bg-linear-to-r from-cyan-500 to-blue-500'>Search</button>

                    </div>
                    <div className='container flex justify-center gap-5 -mlo-0 md:-ml-7'>
                        <div>
                            <span className='text-white text-3xl font-normal'><CountUp start={8000} end={9000} duration={4} /><span className='text-amber-400 w-3'>+</span>
                            </span>
                            <p className='font-light text-gray-300'>Premium Product</p>
                        </div>
                        <div>
                            <span className='text-white text-3xl font-normal'><CountUp start={1800} end={2000} duration={4} /><span className='text-amber-400 w-3'>+</span>
                            </span>
                            <p className='font-light text-gray-300'>Happy Customer</p>
                        </div>
                        <div>
                            <span className='text-white text-3xl font-normal'><CountUp start={18} end={28} duration={4} /><span className='text-amber-400 w-3'>+</span>
                            </span>
                            <p className='font-light text-gray-300'>Awards Winning</p>
                        </div>
                    </div>

                </div>
                <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    transition={{ duration: 1 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className=' mx-auto md:w-[500px] h-[550px]'
                >

                    <img className='w-[400px] rounded-t-full border-6 border-gray-500 m-2' src={hero} alt="" />
                </motion.div>
            </div>
        </div>
    );
};

export default Cover;