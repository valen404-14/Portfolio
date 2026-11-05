import { useState } from "react"
import { ContextoTema } from "./ContextoTema"
import { ContextoIdioma } from "./ContextoIdioma"
import { Link } from "react-router-dom"
import { ToggleIdioma } from "./ToggleIdioma"
import { ImplementacionContexto } from "./ToggleTema"
import { IdiomaYTema } from "./IdiomaYTema"

export function TA15Pagina() {
    const [tema, setTema] = useState(false)
    const [idioma, setIdioma] = useState(true)


    return (
        <>
            <ContextoIdioma.Provider value={{ idioma, setIdioma }}>
                <ContextoTema.Provider value={{ tema, setTema }}>
                    <IdiomaYTema></IdiomaYTema>
                    <ImplementacionContexto />
                    
                </ContextoTema.Provider>
                <ToggleIdioma />
            </ContextoIdioma.Provider>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}