import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const navigate = useNavigate()

  return (
    <>
      <div>
        <h1>
          Northeastern Beta Database
        </h1>
        <button onClick={() => navigate('/contact-sheet')}>
          Contact Sheet
        </button>
        <button onClick={() => navigate('/coop-list')}>
          Co-op List
        </button>
        <button onClick={() => navigate('/club-list')}>
          Club List
        </button>
        <button className="createaccountbutton" onClick={() => navigate('/create-account')}>
          Create a Contact
        </button>
      </div>
    </>
  )
}

export default App
