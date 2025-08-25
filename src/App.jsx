import React from 'react'
import './i18n'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'

const App = () => {
  return (
    <div className='min-h-screen transition-colors'>
      <Header />
      <Hero />
    </div>
  )
}

export default App
