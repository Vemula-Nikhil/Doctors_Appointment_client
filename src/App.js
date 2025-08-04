import {BrowserRouter, Route, Routes, } from 'react-router-dom'

import LandingPage from './components/LandingPage'
import DoctorProfilePage from './components/DoctorProfilePage'
import BookingPage from './components/BookingPage'
import './App.css';

const App = () => {
  return(
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<LandingPage/>} />
        <Route exact path="/doctor/:id" element={<DoctorProfilePage/>} />
        <Route exact path="/doctors/booking/form/" element={<BookingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
