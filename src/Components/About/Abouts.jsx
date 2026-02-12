import React from 'react'
import { BiTransferAlt } from "react-icons/bi"; // <--import icon
import { MdAccountBalance, MdOutlineSecurity } from "react-icons/md"; // <--import icon
import './Abouts.css' // <-- import AboutsComponents
const Abouts = () => {
  return (
    <section className='AboutsSection py-14'>
      <div className='container'>
            <p className='p font-text'data-aos='fade-right' data-aos-duration='1200'>Lorem ipsum dolor sit amet.</p>
            <div className="experience">
                  <h1 className='font-text' data-aos='fade-right' data-aos-duration='1200'>experience that grows<br />with your scale.</h1>
                  <p className='font-desc' data-aos='fade-left' data-aos-duration='1200'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br /> Recusandae accusamus asperiores quos quae reprehenderit officia vero sed similique. <br /> Sint error expedita excepturi quae harum nemo.</p>
            </div>
            <div className="icon" data-aos='fade-up' data-aos-duration='1200'>
                  <div className="icon1">
                        <BiTransferAlt className='text-4xl text-cyan-700'/>
                        <h3 className='font-text'>free tranfers</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br /> Doloribus odit velit sint accusamus aliquid ab voluptates officiis magni, quidem, veniam rerum, dolores assumenda eligendi.</p>
                  </div>

                  <div className="icon1">
                        <MdAccountBalance className='text-4xl text-cyan-700'/>
                        <h3 className='font-text'>multiple account</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br /> Doloribus odit velit sint accusamus aliquid ab voluptates officiis magni, quidem, veniam rerum, dolores assumenda eligendi.</p>
                  </div>

                  <div className="icon1">
                        <MdOutlineSecurity className='text-4xl text-cyan-700'/>
                        <h3 className='font-text'>unmatched security</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br /> Doloribus odit velit sint accusamus aliquid ab voluptates officiis magni, quidem, veniam rerum, dolores assumenda eligendi.</p>
                  </div>
            </div>
      </div>
    </section>
  )
}

export default Abouts