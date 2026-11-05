import { Routes, Route } from 'react-router-dom'
import { HomeTA16 } from './HomeTA16';
import { Contact } from './Contact';
import { About } from './About';

export function TA16Pagina() {
    return (
        <Routes>
            <Route path="/" element={<HomeTA16 />} />
            <Route path="/Home" element={<HomeTA16 />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/About" element={<About />} />
        </Routes>
    )
}