import React from 'react'
import mosque from '../assets/images/reverse.png';



function Hero() {
  // return (
  //   <section className=" p-10 bg-[url('./assets/images/hero_green-min.jpg')] bg-cover bg-center bg-no-repeat "> 
  //       <div className='w-full max-w-screen h-auto flex justify-between  '>
  //       <div className=' w-1/3  pr-1' >
  //           <h1 className='text-orange-100 text-8xl font-bold mb-5 font-arabi'>Khulna University <br /> Deeni Community </h1>
  //           <p className='text-custom'>Connecting hearts through faith,knowledge, and action</p>
  //       </div>
  //       <div className='w-1/2 '>
  //           <img src={mosque} alt="" className='w-full bg-cover object-fit  '  />
  //       </div>
  //       </div>
      
  //   </section>
  // )
return (
  <section className="relative bg-cover bg-center bg-no-repeat bg-[url('./assets/images/hero_green-min.jpg')]" >
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-0"></div>

    <div className="relative z-10 max-w-7xl ml-10  flex flex-col md:flex-row  justify-between px-6 py-24">
      {/* Text Content */}
      <div className="md:w-1/2 text-white">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 font-arabi">
          Khulna University <br /> Deeni Community
        </h1>
        <p className="text-lg md:text-xl text-orange-100">Connecting hearts through faith, knowledge, and action</p>
      </div>

      {/* Image */}
      <div className="md:w-1/2 mt-10 md:mt-0">
        <img src={mosque} alt="Mosque" className="w-full h-auto rounded-xl shadow-lg" />
      </div>
    </div>
  </section>
);


}

export default Hero
