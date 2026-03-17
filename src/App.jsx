import React from 'react'
import Header from './components/Header';
import GameCard from './components/GameCard.jsx';
import Hero from './sections/Hero.jsx';
import Menu from './sections/Menu.jsx'
import Gallery from './sections/History.jsx';
import Noticias from './sections/Noticias.jsx';
import Footer from './sections/Footer.jsx';
import DarkModeToggle from './components/DarkModeToggle.jsx';


export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Menu />
      <Gallery />
      <Noticias />
      <Footer />
      <DarkModeToggle />

    </>
  )
}
