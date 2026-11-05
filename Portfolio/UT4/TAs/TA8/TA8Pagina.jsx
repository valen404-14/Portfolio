import { Tareas3 } from "./TA8.jsx"
import { Link } from "react-router-dom"

export function TA8Pagina() {
    return (
        <>
            <Tareas3></Tareas3>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}