import React from 'react'
import './Us.css' // <-- import us.css
import { LuCircleArrowOutUpRight } from "react-icons/lu"; // <-- import icon
import { RiBankFill } from "react-icons/ri"; // <-- import icon
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";// <-- import icon
import Img00 from '../../assets/img/imag01.jpg' // <-- import image
const Us = () => {
      return (
            <section className='us'>
                  <div className='container whyus'>
                        <h5 className='font-text'  data-aos='zoom-in' data-aos-duration='1200'>why us</h5>
                        <h2 className='font-text' data-aos='zoom-in' data-aos-duration='1200'>why they prefer chim borey</h2>
                        <div className="box">
                              <div className='flex gap-7'>
                                    <div className="box1" data-aos='fade-right' data-aos-duration='1200'>
                                          <h5>5k+</h5>
                                          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque ab temporibus doloribus atque ad repellendus aut, consequuntur obcaecati saepe iusto ullam, possimus earum fugit pariatur.</p>
                                    </div>
                                    <div className="box2" data-aos='fade-right' data-aos-duration='1200'>
                                          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus fugit praesentium quisquam impedit reiciendis repellat, deserunt soluta aliquam quo aspernatur officiis, eaque velit. Inventore, corporis.</p>
                                          <h5>
                                                <LuCircleArrowOutUpRight className='w-12 h-12 rounded-full bg-cyan-700 p-2 text-2xl' />
                                                <div>
                                                      <FaArrowLeftLong  />
                                                      <FaArrowRightLong />
                                                </div>
                                                <RiBankFill className='w-12 h-12 rounded-full bg-cyan-700 p-2 text-2xl'/>
                                          </h5>
                                    </div>
                              </div>
                              <div className="box3 w-full" data-aos='fade-up' data-aos-duration='1200'>
                                    <div className='div1'>
                                          <h3>No asset volatility</h3>
                                          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi provident, <br /> incidunt pariatur tempora ipsum consequatur tenetur expedita, <br /> error possimus ex reprehenderit odio laborum necessitatibus consectetur.</p>
                                    </div>
                                    <div className='div2'>
                                          <img src={Img00} alt="" />
                                    </div>
                              </div>
                        </div>
                  </div>
            </section>
      )
}

export default Us