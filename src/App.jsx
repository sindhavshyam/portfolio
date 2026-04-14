import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loading from './components/Loading'

function App() {

  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    setTimeout(() => {
      setLoading(false)
    }, 2000);
  },[])

  return (
    <div className='w-full relative'>
      {loading ? <Loading/>:
      <>
      <Navbar/>
      <Hero/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer /></>}
    </div>
  )
}

export default App
