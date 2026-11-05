import { useState } from "react"
import { ImplementacionContexto } from "./ImplementacionContexto"
import { Theme } from "./Theme"
import { Tema } from "./Contexto"
import { Link } from "react-router-dom"

export function TA14Pagina() {
    const [tema, setTema] = useState(false)

    return (
        <>
            <Tema.Provider value={{ tema, setTema }}>
                <ImplementacionContexto />
                <Theme />
            </Tema.Provider>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}