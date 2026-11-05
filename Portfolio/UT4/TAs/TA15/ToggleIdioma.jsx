import { useContext } from "react"
import { ContextoIdioma } from "./ContextoIdioma"
export function ToggleIdioma() {
    const { idioma, setIdioma } = useContext(ContextoIdioma)

    function manejarCambio() {
        setIdioma(!idioma)
    }

    return (
        <button onClick={manejarCambio}>
            Cambiar a {idioma ? "fr" : "es"}
        </button>
    )
}