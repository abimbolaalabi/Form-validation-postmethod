import { useState } from 'react'
import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'

function App() {


  return (
  <BrowserRouter>
  <Routes>
   <Route path="/" element={<SignUp/>}/>
   <Route path="login" element={<Login/>} /> 
   <Route path="dashboard" element={<Dashboard/>}/>
  </Routes>
  </BrowserRouter>
  )
}

export default App
