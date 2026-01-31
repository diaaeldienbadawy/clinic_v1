
import {HeroSection} from '../../Components/Home/HeroSection'
import {ContactsList} from '../../Components/ContactUs/ContactsList'
import EventsCollection from '../../Components/Home/EventsCollection'
import {Questions} from '../../Components/Home/Questions'
import {HomeServices} from '../../Components/Home/HomeServices'
import { Booking } from '../../Components/Home/Booking'

const HomePage = () => {
  const rr = ()=> alert('hh2')
  return (
    <div>
      <HeroSection></HeroSection>
      {/* <Booking></Booking> */}


      <HomeServices/>
      <EventsCollection/>
      <Questions/>
      <ContactsList/>
    </div>
  )
}

export default HomePage
