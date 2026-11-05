import { useContext } from "react"
import { Tema } from "./Contexto"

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

export function Theme() {
    const { tema } = useContext(Tema)

    return (
        <div style={tema ? estiloOscuro : estiloClaro}>
            <h1>Hola</h1>
        </div>
    )
}