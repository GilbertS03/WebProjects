import { useState } from 'react'
import './App.css'
import {Routes, Route, } from 'react-router-dom'
import NavLinkBar from './components/NavLinkBar'
import RecipePlanner from './components/RecipePlanner'
import About from './components/About'
import Contact from './components/Contact'

function App() {

  return (
    <>
        <NavLinkBar />
        <div>
            <Routes>
                <Route path='/' element={<RecipePlanner />}></Route>
                <Route path='/about' element={<About/>}></Route>
                <Route path='contact' element={<Contact/>}></Route>
            </Routes>
        </div>
    </>
  )
}

export default App;
