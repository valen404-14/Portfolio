import { useContext } from "react"
import { NombreContext } from "./Contexto"

export function InputNombre() {
    const { nombre, setNombre } = useContext(NombreContext)

    function manejarCambio(event) {
        setNombre(event.target.value)
    }

    return (
        <input type="text" value={nombre} onChange={manejarCambio} />
    )
}