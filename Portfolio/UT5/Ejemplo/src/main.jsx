import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import { Home } from './paises/Home.jsx';
import {Pais} from './paises/Pais.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/countries" replace />} />
        <Route path="/countries" element={<Home></Home>}></Route>
        <Route path="/countries/:codigo" element={<Pais />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
