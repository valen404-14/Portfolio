import { Tareas2 } from "./TA7.jsx"
import { Link } from "react-router-dom"

export function TA7Pagina() {
    return (
        <>
            <Tareas2></Tareas2>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}