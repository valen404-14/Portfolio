import { useState } from 'react'
import './TA3.css'

export function Input() {
    const [texto, setTexto] = useState("")

    function manejarCambio(event) {
        setTexto(event.target.value)
    }

    return (
        <div className="contenedorInput">
            <input 
                type='text' 
                className='inputClase' 
                value={texto}
                onChange={manejarCambio}
            />
            <p className='parrafoAMostrar'>{texto}</p>
        </div>
    )
}