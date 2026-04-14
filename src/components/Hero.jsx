import React from 'react'
import { TypeAnimation } from 'react-type-animation'
import logo from "../assets/logo.jpg"
import { useNavigate } from 'react-router-dom'
import {anticipate, motion} from 'motion/react'

function Hero() {
  const navigate = useNavigate()
  return (
    <div id='home' className='dot-pattern h-screen w-full flex flex-col justify-center items-center pt-10'>
      {/* animation divs */}
    <motion.div
    
    className='blur-effect absolute top-60 right-[-10px]'></motion.div>
    <motion.div className='blur-effect absolute top-110 left-[-10px]'></motion.div>

      <div className='bg-red-500 h-40 w-40 rounded-full text-white mb-8 overflow-hidden shadow mt-10'>
        <img src={logo} alt="" />
      </div>
      <h1 className="text-5xl md:text-5xl font-bold h-17 text-white">
          Hi, I'm{' '}
          <span className="text-color sansita-font">Shyam</span>
        </h1>
        {/* type animation */}
         <h1 className='text-xl mb-8'>Hi I'm <TypeAnimation
      sequence={[
        // Same substring at the start will only be typed out once, initially
        'Web developer',
        2000, // wait 1s before replacing "Mice" with "Hamsters"
        'Figma Basic Designer',
        2000,
        'React Developer',
        2000
      ]}
      wrapper="span"
      speed={50}
      repeat={Infinity}
      className='text-xl text-red-500'
    /></h1>
    <p className='text-xl text-center mx-auto text-gray-400 mb-8 px-3'>
        I create amazing web experiences that help businesses grow and succeed in the digital world.
    </p>

    {/* contact & git hub buttons  */}
    <div className='w-full p-4 flex flex-col md:flex-row items-center justify-center gap-4'>
        <button onClick={()=>window.open("https://github.com/sindhavshyam/", "_blank")} className='w-full md:w-[30%] text-xl bg-blue-500 rounded-full p-4 cursor-pointer'>Github</button>
        <button onClick={()=>window.open("https://www.linkedin.com/in/shyam-sindhav-053b96351")} className='w-full md:w-[30%] text-xl bg-yellow-500 rounded-full p-4 cursor-pointer'>Connect With Me</button>
    </div>
    </div>
  )
}

export default Hero
