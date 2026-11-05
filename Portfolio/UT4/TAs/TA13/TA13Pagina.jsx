import { useState } from "react"
import { NombreContext } from "./Contexto"
import { NombreContexto } from "./NombreContexto"
import { InputNombre } from "./InputNombre"
import { Link } from "react-router-dom"

export function TA13Pagina() {
    const [nombre, setNombre] = useState("Juan")

    return (
        <>
            <NombreContext.Provider value={{ nombre, setNombre }}>
                <InputNombre />
                <NombreContexto />
                <NombreContexto />
            </NombreContext.Provider>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>

    )
}