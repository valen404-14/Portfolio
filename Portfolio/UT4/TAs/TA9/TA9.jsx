import { useState, useEffect } from "react"
export function Contador2(){
    const [cuenta, setCuenta] = useState(0);
    function disminuir(){
        setCuenta(cuenta-1)
    }
    function aumentar(){
        setCuenta(cuenta+1)
    }
    useEffect(() => {
            document.title = `Contador: ${cuenta}`
        }, [cuenta]);
        return(
        <>
            <h1>La cuenta actual es de: {cuenta}</h1>
            <button onClick={disminuir}>Disminuir</button>
            <button onClick={aumentar}>Aumentar</button>
        </>
    )
}