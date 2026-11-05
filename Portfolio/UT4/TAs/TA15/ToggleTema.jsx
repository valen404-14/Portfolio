import { useContext } from "react"
import { ContextoTema } from "./ContextoTema"
export function ImplementacionContexto() {
    const { tema, setTema } = useContext(ContextoTema)

    function manejarCambio() {
        setTema(!tema)
    }

    return (
        <button onClick={manejarCambio}>
            Cambiar a {tema ? "claro" : "oscuro"}
        </button>
    )
}