import React from 'react'
import './End.css' // <-- import End.css
import { MdArrowOutward } from "react-icons/md";
const End = () => {
      return (
            <section className='endsection pt-14'>
                  <div className='container end' data-aos='zoom-in' data-aos-duration='1200'>
                        <p className='font-text text-sm text-green-800 mt-[20px]'>Lorem.</p>
                        <div className="divdvi">
                              <div className="read" data-aos='fade-right' data-aos-duration='1200'>
                                    <h4 className='font-text'>ready to level up your <br /> payment process?</h4>
                                    <p className='lorem font-desc'>Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Doloremque quis quaerat minima reprehenderit perspiciatis dolorem <br /> rerum distinctio eius in. Fugiat ipsa tenetur sunt itaque aspernatur!</p>
                              </div>
                              <div className="submit" data-aos='fade-left' data-aos-duration='1200'>
                                    <button className='sub'>get start</button>
                                    <div className="start">
                                          <button className='str'>see more</button>
                                          <MdArrowOutward className='absolute right-4 text-white top-2'/>
                                    </div>
                              </div>
                        </div>
                  </div>
            </section>
      )
}

export default End