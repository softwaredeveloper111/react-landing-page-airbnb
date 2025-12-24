import React from 'react'
import NavContainer from './components/Nav Container/NavContainer'
import Hero from './components/Hero/Hero'
import data from "./data.js";
import Footer from './components/footer/Footer.jsx';

const App = () => {
 
  return (
    <div className='main'>
        
      <NavContainer/>
      <Hero data = {data}/>
      <Footer/>
    </div>
  )
}

export default App