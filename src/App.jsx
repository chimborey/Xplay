import React, { useEffect } from 'react'
import Navbar from './Components/Navbar/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home' // <-- import Homepage
import Header from './Pages/Header' // <-- import Headerpage
import Footer from './Pages/Footer' // <-- import Footerpage
import AOS from 'aos' // <-- import AOS
import About from './Pages/About' // <-- import Aboutpage
import Contact from './Pages/Contact' // <-- import Contactpage
import Customer from './Pages/Customer'  // <-- import Customerpage
import Pricing from './Pages/Pricing' // <-- import Pricingpage
const App = () => {
  // AOS init
  useEffect (()=>{
    AOS.init({
      duration: 100,
      offset : 100,
      once : false
    })
  })
  return (
    <BrowserRouter>
    <Header />
      <Routes>
        <Route path='/' element ={<Home />}></Route>
        <Route path='/About' element ={<About />}></Route>
        <Route path='/Contact' element ={<Contact />}></Route>
        <Route path='/Customer' element ={<Customer />}></Route>
        <Route path='/Pricing' element ={<Pricing />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App