import React from 'react'
import './Help.css' // <-- import Help.css
import { MdArrowOutward } from "react-icons/md"; // <-- import icon
const Help = () => {
  return (
    <section className='help pt-14 '>
      <div className='container helphero'>
        <h6 className='font-text'>our mission</h6>
        <h3>we,re helped</h3>
        <h2 className='font-text'>Innovative companies</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Aut ipsa vel labore officia numquam minus!</p>
        <div className='group font-text'>
          <div className="div29">
            <h4>29%</h4>
            <p>Lorem, ipsum dolor.</p>
          </div>
          <div className="div29">
            <h4>150k</h4>
            <p>Lorem, ipsum dolor.</p>
          </div>

          <div className="div29">
            <h4>12+</h4>
            <p>Lorem, ipsum dolor.</p>
          </div>
        </div>
        <div className='flex flex-col  mt-[40px]'>
          <h6 className="text-emerald-500 text-4xl font-text" data-aos='zoom-in' data-aos-duration='1200'>Lorem ipsum dolor sit amet.</h6>
          <div className="plus">
            <div className="plus1"  data-aos='fade-right' data-aos-duration='1200'>
              <p>plus</p>
              <div className='plus1_01'>
                <h3>$4.99/month</h3>
                <MdArrowOutward className='absolute -right-[240%]' />
              </div>
            </div>

            <div className="plus2"  data-aos='fade-left' data-aos-duration='1200'>
              <p>plus</p>
              <div className='plus1_02'>
                <h3>$4.99/month</h3>
                <MdArrowOutward className='absolute -right-[240%]' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Help