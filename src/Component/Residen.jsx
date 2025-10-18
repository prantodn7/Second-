import { useEffect, useState } from 'react';
import img1 from '../assets/public/prologis.png'
import img2 from '../assets/public/tower.png'
import img3 from '../assets/public/equinix.png'
import img4 from '../assets/public/realty.png'
import left from '../assets/public/left_arrow.svg'
import right from '../assets/public/right_arrow.svg'

const Residen = () => {
    const [data, setdata] = useState([])
    const [current, setCurrent] = useState(0)
    const [card, setCard] = useState(1)

     const nextProject = () =>{
       setCurrent((next)=> (next+1)%data.length) 
    }

    const prevProject = () =>{
       setCurrent((prev)=> prev === 0 ? data.length - 1 : prev-1)
    }

    // useEffect(()=>{
    //     const updateshow = () =>{
    //         if(window.innerWidth >= 1024){
    //             setCard(data.length)
    //         }else{
    //             setCard(1)
    //         }
    //     }
    //     updateshow()
    //     window.addEventListener('resize',updateshow)
    //     return() =>  window.addEventListener('resize',updateshow)
    // },[])
   
    useEffect(() => {
        fetch('Residen.json')
            .then(res => res.json())
            .then(data => setdata(data))
    }, [])
    return (
        <div className=' flex-col justify-center  mb-10' id='Residen'>

            <div className=''>
                <div className='md:flex justify-around   ml-42 md:ml-0 gap-10'>
                <img src={img1} className=' w-[150px] h-[100px] ' alt="" />
                <img src={img2} className='w-[150px] h-[100px]' alt="" />
                <img src={img3} className='w-[150px] h-[100px]' alt="" />
                <img src={img4} className='w-[150px] h-[100px]' alt="" />
            </div>
            </div>
            <div className=' mx-auto py-10  w-full overflow-hidden flex-col text-center md:text-start space-y-3 mt-10'>
                <h2 className='text-3xl text-amber-400 font-semibold'>Best Choices</h2>
                <h2 className='text-4xl text-gray-700 font-semibold'>Popular Residencies</h2>
                <p className='text-gray-500'>We always ready to help by providijng the best services for you. We beleive a good blace to live can make your life better</p>
                
            </div>
            <div className='overflow-hidden'>
                <div className='flex mx-auto gap-8 transform duration-500 ease-out' style={{transform: `translateX(-${(current*100)/card}%)`}}>
                {
                    data.map((datas => (
                        <div key={datas.id} datas={datas} className=" px-5 w-96 ml-10 md:ml-0 sm:w-1/4 shrink-0 ">
                            <figure className=" pt-10">
                                <img
                                    src={datas.photo}
                                    alt="Shoes"
                                    className="rounded-xl " />
                            </figure>
                            <div className="  items-start text-start  space-y-3 pt-1 ">
                                <h2 className="text-2xl text-gray-500 font-semibold"><span className='text-l text-amber-500'>$</span>{datas.price}</h2>
                                <h2 className='text-2xl text-gray-700 font-bold'>{datas.name}</h2>
                                <p className='text-xs text-gray-600 w-[300px]'>{datas.text}</p>
                            </div>
                        </div>
                    )))
                }
                
            </div>
            <div className='flex justify-center gap-2 mt-7'>
                    <button onClick={prevProject} aria-level={"Previous project"}><img src={left} className='bg-blue-200 w-8 h-8 px-2 py-2 rounded cursor-pointer hover:scale-105 ' alt="Previous project" /></button>
                    <button onClick={nextProject} aria-level={"Next project"}><img src={right} className='bg-blue-200 w-8 h-8 px-2 py-2 rounded cursor-pointer hover:scale-105' alt="Next project" /></button>
                </div>
            </div>
        </div>
    );
};

export default Residen;