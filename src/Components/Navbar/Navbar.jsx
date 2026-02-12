import React from 'react'
import './Navbar.css' // <-- import Nav.css
import { Link, NavLink } from 'react-router-dom' // <-- import Link
import ImgLogo from '../../assets/img/logo.jpg' // <-- import logo
import { GiHamburgerMenu } from "react-icons/gi"; // <-- import icon
import { MdOutlineCloseFullscreen } from "react-icons/md"; // <-- import icon
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react' // <-- import clerk
import { useState } from 'react';
const Navbar = () => {
  const [isNavbar, setIsNavBar] = useState (false)
  return (
    <header className='header z-50'>
      <nav className='navbar container ' data-aos='zoom-in' data-aos-duration='1200'>
        {/* logo */}
        <div className="logo py-7">
          <img src={ImgLogo} alt="ImgLogo" className='ImgLogo' />
          <h3 className='font-title h3'>
            <Link to={'/'}>Chim<span>Borey</span></Link>
          </h3>
        </div>
        {/* menu */}
        <div className='hidden md:block py-14'>
          <div className='menu'>
            <NavLink to={'/'} className='Navlink font-text'>home</NavLink>
            <NavLink to={'/Customer'} className='Navlink font-text'>Customers</NavLink>
            <NavLink to={'/Pricing'} className='Navlink font-text'>Pricing</NavLink>
            <NavLink to={'/About'} className='Navlink font-text'>About</NavLink>
            <NavLink to={'/Contact'} className='Navlink font-text'>Contact</NavLink>
          </div>
        </div>
        {/* btn */}
        <div className='btns' >
          {/* Show the sign-in and sign-up buttons when the user is signed out */}
          <SignedOut>
            <SignInButton  className='SignInButton font-title'/>
          </SignedOut>
          {/* Show the user button when the user is signed in */}
          <SignedIn>
            <UserButton className='UserButton'/>
          </SignedIn>
          
          <button className="btn md:hidden sm:block">
            {
              isNavbar ?
              <MdOutlineCloseFullscreen onClick={()=>setIsNavBar(!isNavbar)}/>
              :
              <GiHamburgerMenu onClick={()=>setIsNavBar(!isNavbar)}/>
            }
          </button>
        </div>
      </nav>
      {/* menu mobile */}
      <div className={`${isNavbar? 'block': 'hidden'} py-12 w-full border-b-2 border-slate-400`} onClick={()=> setIsNavBar(!isNavbar)}>
          <div className='menus'>
            <NavLink to={'/'} className='Navlinks font-text'>home</NavLink>
            <NavLink to={'/Customer'} className='Navlink font-text'>Customers</NavLink>
            <NavLink to={'/Pricing'} className='Navlink font-text'>Pricing</NavLink>
            <NavLink to={'/About'} className='Navlink font-text'>About</NavLink>
            <NavLink to={'/Contact'} className='Navlink font-text'>Contact</NavLink>
          </div>
        </div>
    </header>
  )
}

export default Navbar