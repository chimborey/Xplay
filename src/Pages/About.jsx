import React from 'react'
import Abouts from '../Components/About/Abouts' // <-- import Aboutcomponents
import Us from '../Components/US/Us' // <-- import Uscomponents

const About = () => {
  return (
    <div className='pt-14 mb-12'>
      <Abouts />
      <Us />
    </div>
  )
}

export default About