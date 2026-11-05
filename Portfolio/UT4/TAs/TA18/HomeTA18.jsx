import { Link } from "react-router-dom";
import { useState } from "react";
import { useContext } from "react";
import { Verificado } from "./Verificacion/ContextoVerificado";

export function HomeTA18() {

    const {verificado, setVerificado} = useContext(Verificado)
    function manejarCambio() {
        setVerificado(!verificado)
    }
    return (
        <>
            <h1>Home</h1>
            <div>
                <p>Verificado</p><input type="checkbox" checked={verificado} onChange={manejarCambio}></input>
            </div>
            <div>
                <Link to="/TA/TA18/Protected">Protected</Link><br />
                <Link to="/TA/TA18/NoProtected">No Protected</Link>
            </div>
            <div>
                <Link to="/">Volver (a la lista de TAs)</Link>
            </div>
        </>
    )
}
