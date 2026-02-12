import React from 'react'
import Hero from '../Components/hero/Hero' // <-- import Herocomponents
import State from '../Components/State/State' // <-- import Statecomponents
import Abouts from '../Components/About/Abouts' // <-- import Aboutcomponents
import Us from '../Components/US/Us' // <-- import Uscomponents 
import Sectionbar from '../Components/Section/Sectionbar' // <-- import Sectioncomponents
import Help from '../Components/Help/Help' // <-- import Helpcomponents
import End from '../Components/End/End' // <-- import Endcomponents
import Contact from './Contact' // <-- import Contactpage
import Customer from './Customer' // <-- import customerpage
import Pricing from './Pricing' // <-- import Pricingpage
const Home = () => { 
  return (
    <section>
      <Hero />
      <State />
      <Abouts />
      <Us />
      <Sectionbar />
      <Help />
      <End />
      <Customer />
      <Pricing />
      <Contact />
    </section>
  )
}

export default Home