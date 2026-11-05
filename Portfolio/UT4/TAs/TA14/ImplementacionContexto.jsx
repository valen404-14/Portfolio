import { useContext } from "react"
import { Tema } from "./Contexto"

export function ImplementacionContexto() {
    const { tema, setTema } = useContext(Tema)

    function manejarCambio() {
        setTema(!tema)
    }

    return (
        <button onClick={manejarCambio}>
            Cambiar a {tema ? "claro" : "oscuro"}
        </button>
    )
}