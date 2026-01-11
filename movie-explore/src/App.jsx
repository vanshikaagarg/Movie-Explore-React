import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'

function App() {
  

  return (

    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
           <Route path='/movie/:id' element={<MovieDetail/>}/>
      </Routes>
    </Router>
   
  )
}

export default App
