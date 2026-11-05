import './style.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { TA1Pagina } from '../TA1/TA1Pagina.jsx'
import { TA2Pagina } from '../TA2/TA2Pagina.jsx'
import { TA3Pagina } from '../TA3/TA3Pagina.jsx'
import { TA4Pagina } from '../TA4/TA4Pagina.jsx'
import { TA5Pagina } from '../TA5/TA5Pagina.jsx'
import { TA6Pagina } from '../TA6/TA6Pagina.jsx'
import { TA7Pagina } from '../TA7/TA7Pagina.jsx'
import { TA8Pagina } from '../TA8/TA8Pagina.jsx'
import { TA9Pagina } from '../TA9/TA9Pagina.jsx'
import { TA10Pagina } from '../TA10/TA10Pagina.jsx'
import { TA11Pagina } from '../TA11/TA11Pagina.jsx'
import { TA12Pagina } from '../TA12/TA12Pagina.jsx'
import { TA13Pagina } from '../TA13/TA13Pagina.jsx'
import { TA14Pagina } from '../TA14/TA14Pagina.jsx'
import { TA15Pagina } from '../TA15/TA15Pagina.jsx'
import { TA16Pagina } from '../TA16/TA16Pagina.jsx'
import { TA17Pagina } from '../TA17/TA17Pagina.jsx'
import { Producto } from '../TA17/Producto.jsx'
import { TA18Pagina } from '../TA18/TA18Pagina.jsx'
import { Pagina } from '../Tienda/Pagina.jsx'
import { Home } from './Home.jsx'

const container = document.querySelector('#app')
const root = createRoot(container)

root.render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/TA" element={<Home />}/>
                <Route path="/TA/TA1" element={<TA1Pagina />} />
                <Route path="/TA/TA2" element={<TA2Pagina />} />
                <Route path="/TA/TA3" element={<TA3Pagina />} />
                <Route path="/TA/TA4" element={<TA4Pagina />} />
                <Route path="/TA/TA5" element={<TA5Pagina />} />
                <Route path="/TA/TA6" element={<TA6Pagina />} />
                <Route path="/TA/TA7" element={<TA7Pagina />} />
                <Route path="/TA/TA8" element={<TA8Pagina />} />
                <Route path="/TA/TA9" element={<TA9Pagina />} />
                <Route path="/TA/TA10" element={<TA10Pagina />} />
                <Route path="/TA/TA11" element={<TA11Pagina />} />
                <Route path="/TA/TA12" element={<TA12Pagina />} />
                <Route path="/TA/TA13" element={<TA13Pagina />} />
                <Route path="/TA/TA14" element={<TA14Pagina />} />
                <Route path="/TA/TA15" element={<TA15Pagina />} />
                <Route path="/TA/TA16/*" element={<TA16Pagina />}/>
                <Route path="/TA/TA17/" element={<TA17Pagina />}/>
                <Route path="TA/TA17/:codigo" element={<Producto />} />
                <Route path="/TA/TA18/*" element={<TA18Pagina />}/>
                <Route path="/TA/pagina" element={<Pagina />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
)