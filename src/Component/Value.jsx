import React from 'react';
import value from '../assets/public/value.png'
import { MdInsertChart, MdOutlineVerifiedUser, MdVerifiedUser } from 'react-icons/md';
import { AiOutlineClose, AiOutlineCloseCircle } from 'react-icons/ai';

const Value = () => {
    return (
        <div className='flex-1 md:flex justify-center items-center gap-10 m-3 mt-10 ' id='Value'>
            <div>
                 <img className='w-[650px] h-[480px] rounded-t-full border-6 border-gray-500 ' src={value} alt="" />
            </div>
            <div>
                <div className='mb-5 text-center md:text-start space-y-2 '>
                    <h2 className='text-3xl text-amber-400 font-semibold'>Our Value</h2>
                    <h1 className='text-4xl text-gray-700 font-semibold'>Value We Give to You</h1>
                    <p className='text-gray-500'>We always ready to help by providijng the best services for you. We beleive a good blace to live can make your life better</p>
                </div>
                <div className='space-y-5'>
                    
                    <div tabIndex={0} className=" collapse collapse-arrow border-base-300 border duration-500 focus:shadow-xl shadow-blue-200">
                        
                        <div className="collapse-title text-gray-600 font-bold flex items-center gap-2 "><span className='text-blue-600 bg-blue-200 w-8 h-8 px-2 py-2 rounded'><MdVerifiedUser /></span> Best interest rates on the market</div>
                        <div className="collapse-content">
                            <p>Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut occaecat consequat est minim minim esse tempor laborum consequat esse adipisicing eu reprehenderit enim.</p>
                        </div>
                    </div>
                     <div tabIndex={0} className=" collapse collapse-arrow border-base-300 border duration-500 focus:shadow-xl shadow-blue-200">
                        <div className="collapse-title font-bold flex items-center gap-2"><span className='text-blue-600 bg-blue-200 w-8 h-8 px-2 py-2 rounded'>< AiOutlineCloseCircle/> </span>Prevent unstable prices</div>
                        <div className="collapse-content">
                            <p>Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut occaecat consequat est minim minim esse tempor laborum consequat esse adipisicing eu reprehenderit enim.</p>
                        </div>
                    </div>
                     <div tabIndex={0} className=" collapse collapse-arrow border-base-300 border duration-500 focus:shadow-xl shadow-blue-200">
                        <div className="collapse-title font-bold flex items-center gap-2"><span className='text-blue-600 bg-blue-200 w-8 h-8 px-2 py-2 rounded'><MdInsertChart /></span>Best price on the market</div>
                        <div className="collapse-content">
                            <p>Exercitation in fugiat est ut ad ea cupidatat ut in cupidatat occaecat ut occaecat consequat est minim minim esse tempor laborum consequat esse adipisicing eu reprehenderit enim.</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Value;