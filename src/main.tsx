import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.tsx'
import ContactSheet from './pages/ContactSheet'
import CoopList from './pages/CoopList'
import ClubList from './pages/ClubList'
import CreateAccount from './pages/CreateAccount'
import ActiveList from './pages/contactlist/ActiveList'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/contact-sheet" element={<ContactSheet />} />
      <Route path="/coop-list" element={<CoopList />} />
      <Route path="/club-list" element={<ClubList />} />
      <Route path="/active-list" element={<ActiveList />} />
      <Route path="/create-account" element={<CreateAccount />} />
    </Routes>
  </BrowserRouter>
)