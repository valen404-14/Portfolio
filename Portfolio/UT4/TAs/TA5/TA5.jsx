import { useState } from "react"
export function Mostrar(){
    const [mostrando, setMostrando]=useState(false)
    function toggleMostrar(){
        setMostrando(!mostrando)
    }
    return(
        <>
        <button onClick={toggleMostrar}>{mostrando?"Ocultar":"Mostrar"}</button>
        {mostrando&&<h1>Texto a ocultar</h1>}
        </>
    )
}