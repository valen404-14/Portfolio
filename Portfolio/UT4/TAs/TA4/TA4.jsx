import { useState } from "react"
export function Contador(){
    const [cuenta, setCuenta] = useState(0);
    function disminuir(){
        setCuenta(cuenta-1)
    }
    function aumentar(){
        setCuenta(cuenta+1)
    }
        return(
        <>
            <h1>La cuenta actual es de: {cuenta}</h1>
            <button onClick={disminuir}>Disminuir</button>
            <button onClick={aumentar}>Aumentar</button>
        </>
    )
}