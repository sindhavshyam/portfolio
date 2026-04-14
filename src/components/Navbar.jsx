import React, { useEffect, useState } from 'react'
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { FaGithub } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa6';
import { IoClose, IoMenu } from 'react-icons/io5';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    const [open, isOpen] = useState(false)
    const [isScroll,setIsScroll] = useState(false)
    const [active,setActive] = useState(1)
    const navItems = ['Home', 'Skills', 'Projects', 'Contact'];

const handleActive = (activeId) =>{
    setActive(activeId);
    console.log(activeId)
  }


    useEffect(()=>{
      const handleScroll = ()=>{
        setIsScroll(window.scrollY > 50)
      }
      window.addEventListener("scroll",handleScroll)
      return () => window.removeEventListener("scroll",handleScroll)
    },[])

  return (
    <>
    <section className='w-full md:block'>
        <nav className={` fixed h-13 w-full flex justify-between items-center  text-white ${isScroll ? "blur-nav" : "bg-transparent"} transition duration-300 px-4`}>
        <h3 onClick={()=>{window.location.reload()}} className='text-color sansita-font text-2xl cursor-pointer'>Shyam</h3>
        {open ? (
          <span className='flex md:hidden' onClick={()=> isOpen(!open)}><IoClose size={30}/></span>
        ) : (
          <span className='flex md:hidden' onClick={()=> isOpen(!open)}><IoMenu size={30}/></span>
        )}
        <div className='hidden md:flex '>
          {navItems.map((item,index)=>{
          return <AnchorLink key={index} href={`#${item.toLowerCase()}`} className='hidden md:flex text-md p-2 cursor-pointer '>{item}</AnchorLink>
        })}
        </div>
        <div className='hidden md:flex gap-2'>
          {/* social links */}
          <FaGithub onClick={()=>window.open("https://github.com/sindhavshyam/", "_blank")} cursor={"pointer"} size={20}/>
          <FaLinkedin onClick={()=>window.open("https://www.linkedin.com/in/shyam-sindhav-053b96351")} cursor={"pointer"} size={20}/>
        </div>
      
    </nav>

    {/* mobile navigations links */}
    <div className={`glass-effect fixed  mt-15 flex w-[95%] h-auto bg-gray-600 rounded-2xl p-4 m-2 text-white ${open ? "flex-col" : "hidden"}`}>
        {navItems.map((items,index)=>{
                  return <AnchorLink key={index} onClick={()=>{handleActive(index); isOpen(false);}} href={`#${items.toLowerCase()}`} className={`p-2 ${active === index ? "text-amber-400 font-semibold" : ""}`}>{items}</AnchorLink>
                })}
    </div>
    </section>
    </>
    
  )
}

export default Navbar
