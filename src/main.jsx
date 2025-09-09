import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import PageNotFound from './pages/PageNotFound.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter >
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/login" element={<Login />}/>
      <Route path='/*' element={<PageNotFound />}/>
    </Routes>
  </BrowserRouter>
)
