import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Pokedex from './pages/Pokedex'
import Community from './pages/Community'
import Contact from './pages/Contact'
import styles from './styles/App.module.css'

export default function App(){
  const theme = { primary: '#2b6cb0', accent: '#d53f8c' }

  return (
    <div className={styles.app}>
      <NavBar siteTitle="Meu Sistema" theme={theme} />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Pokedex" element={<Pokedex />} />
          <Route path="/comunidade" element={<Community />} />
          <Route path="/contato" element={<Contact />} />
        </Routes>
      </main>
      <Footer company="Minha Empresa" year={new Date().getFullYear()} theme={theme} />
    </div>
  )
}