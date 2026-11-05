import { Tareas } from "./Tareas"
import { Link } from "react-router-dom"
export function TA6Pagina() {
    return (
        <>
            <Tareas></Tareas>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}