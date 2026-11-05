import { useContext } from "react"
import { NombreContext } from "./Contexto"

export function NombreContexto() {
    const { nombre } = useContext(NombreContext)
    return (
        <>
        <div>
            <h1>{nombre}</h1>
        </div>
        </>
    )
}