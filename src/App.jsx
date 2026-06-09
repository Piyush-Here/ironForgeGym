import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Programs from './components/Programs'
import Trainers from './components/Trainers'
import Membership from './components/Membership'
import Booking from './components/Booking'
import Contact from './components/Contact'
import { useScrollAnimation } from './hooks/useScrollAnimation'
import './App.css'

function App() {
  useScrollAnimation()

  return (
    <>
      <Nav />
      <Hero />
      <Ticker />
      <Programs />
      <Trainers />
      <Membership />
      <Booking />
      <Contact />
    </>
  )
}

export default App
