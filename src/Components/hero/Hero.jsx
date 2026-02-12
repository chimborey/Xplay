import React from 'react'
import './Hero.css' // <-- import Hero.css
import { HiArrowUpRight } from "react-icons/hi2"; // <-- import icon
import { RiCheckboxBlankCircleFill } from "react-icons/ri"; // <-- import icon
import { CiBank } from "react-icons/ci"; // <-- import icon
import { FaRegCreditCard } from "react-icons/fa6"; // <-- import icon
import { RiCircleFill } from "react-icons/ri"; // <-- import icon
import ImgLogo from '../../assets/img/logo.jpg' // <-- import logo
import { Link } from 'react-router-dom'; // <-- import logo
const Hero = () => {
  return (
    <section className='herosection '>
      <div className='container hero'>
        <div className="heroleft" data-aos='fade-right' data-aos-duration='1200'>
          <div className='left_01'>
            <h1 className='font-text h1'>get paid early <br /> and automationally <br /> save all your pay.</h1>
            <p className='font-desc p'>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <div className='max_01'>
              <input type="text" name="" className="email" placeholder='email' />
              <button className='button'>
                <div className='button01'>
                  <p className="button01_01">get started</p>
                  <HiArrowUpRight />
                </div>
              </button>
            </div>
          </div>
          <div className="left_02">
            <h5>klama.</h5>
            <h5>coinbase</h5>
            <h5>instacart</h5>
          </div>
        </div>
        <form action="" className="heroright"  data-aos='fade-left' data-aos-duration='1200'>
          <div className="right_01 ">
            <div className="logo -translate-x-24 mt-7">
              <img src={ImgLogo} alt="ImgLogo" className='ImgLogo' />
              <h3 className='font-title h3'>
                <Link to={'/'}>Chim<span>Borey</span></Link>
                <p className='logo_p'>oceansdtol@gmail.com</p>
              </h3>
            </div>
            <div className="pay">
              <p className='pay_p_00 font-desc'>Lorem, ipsum dolor.</p>
              <p className='pay_p_01 font-desc'> $ 2,658,990</p>
              <p className='pay_p_02 font-desc'>Feb/26/2025</p>
            </div>
            <div className="cart">
              <div id="cart" className='font-desc'>
                <FaRegCreditCard className='ml-4'/>
                <h4 >credit cart</h4>
              </div>
              <RiCheckboxBlankCircleFill className='absolute right-7 text-center top-4 text-emerald-500' />
            </div>
            <div className="bank">
              <CiBank className='ml-4'/>
              <p>bank account</p>
            </div>
            <button className='pay00 font-desc'>pay</button>
          </div>
          <div className="right_02">
            <div className='creditcart'>
              <h4 className='font-text'>credit cart</h4>
              <p
              className='font-text'>273 **** ****</p>
            </div>
            <div className='absolute -bottom-1 flex  items-center  gap-6 text-center justify-center  border-none w-full bg-teal-950 left-0 h-14'>
              <h2 className='font-text capitalize text-white text-md'>mastercart</h2>
              <div className='flex items-center relative'>
                <RiCircleFill  className='text-yellow-500 text-md relative ml-4'/>
              <RiCircleFill  className='text-red-500 text-md absolute right-2'/>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Hero