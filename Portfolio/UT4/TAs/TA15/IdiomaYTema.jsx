import { useContext } from "react"
import { ContextoIdioma } from "./ContextoIdioma"
import { ContextoTema } from "./ContextoTema"

const estiloOscuro = {
    backgroundColor: "#1e1e1e",
    color: "#ffffff",
    padding: "20px"
}

const estiloClaro = {
    backgroundColor: "#ffffff",
    color: "#000000",
    padding: "20px"
}

export function IdiomaYTema() {
    const { tema } = useContext(ContextoTema)
    const { idioma } = useContext(ContextoIdioma)
    const es="hola"
    const fr="je veux reussir la metière svp"
    return (
        <div style={tema ? estiloOscuro : estiloClaro}>
            <h1>{idioma ? es : fr}</h1>
        </div>
    )
}