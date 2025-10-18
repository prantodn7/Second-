import logo from '../assets/public/logo.png'
import icone from '../assets/public/menu_icon.svg'
import cross from '../assets/public/cross_icon.svg'
import { RxCross1 } from 'react-icons/rx';
import { useEffect, useState } from 'react';
const Navbar = () => {
    const [showmenu, setshowmenu] = useState(false)
    useEffect(()=>{
       if(showmenu){
        document.body.style.overflow = 'hidden'
       }else{
        document.body.style.overflow = 'auto'
       }
       return () =>{
        document.body.style.overflow = 'auto'
       }
    },[showmenu])
    return (
        <div className='absolute top-0 left-0 w-full z-10'>
            <div className='flex justify-between items-center py-4 px-6 md:px-20 lg:px-40 bg-transparent'>
                <img src={logo} alt="" />
                <ul className='hidden md:flex justify-center text-gray-200 items-center gap-5'>

                    <a href="#Residen" className='cursor-pointer hover:text-gray-400'>Residencies</a>
                    <a href="#Value" className='cursor-pointer hover:text-gray-400'>Our Value</a>
                    <a href="#Contact" className='cursor-pointer hover:text-gray-400'>Contact Us</a>
                    <a href="#Getstart" className='cursor-pointer hover:text-gray-400'>Get Started</a>
                    <button className=' px-5 py-2 text-white rounded transform duration-300 cursor-pointer hover:scale-125 bg-linear-to-r from-cyan-500 to-blue-500'><a href="#Contact">Contact</a></button>
                    
                </ul>
                <img src={icone} onClick={()=>setshowmenu(true)} alt="" className='md:hidden cursor-pointer w-7' />
                
                
            </div>
            <div className={`md:hidden ${showmenu ? 'fixed w-[150px] h-[250px]' :' w-0 h-0'}  overflow-hidden  bg-white rounded ml-[255px] mt-[-32px]`}>
                <div className='p-3 flex justify-end'>
                    <button onClick={()=>setshowmenu(false)}><img src={cross} className='w-5 font-bold  cursor-pointer' alt="" /></button>
                </div>
                <ul className='flex flex-col items-center space-y-2  '>
                    <a onClick={()=>setshowmenu(false)} href="#Residen" className='cursor-pointer hover:text-gray-400 inline-block'>Residencies</a>
                    <a onClick={()=>setshowmenu(false)} href="#Value" className='cursor-pointer hover:text-gray-400 inline-block'>Our Value</a>
                    <a onClick={()=>setshowmenu(false)} href="#Contact" className='cursor-pointer hover:text-gray-400 inline-block'>Contact Us</a>
                    <a onClick={()=>setshowmenu(false)} href="#Getstart" className='cursor-pointer hover:text-gray-400 inline-block'>Get Started</a>
                    <button className=' px-5 py-2 text-white rounded transform duration-300 cursor-pointer hover:scale-125 bg-linear-to-r from-cyan-500 to-blue-500'>Contact</button>
                </ul>
                
            </div>
        </div>
    );
};

export default Navbar;