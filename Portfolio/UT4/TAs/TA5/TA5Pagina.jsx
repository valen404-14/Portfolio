import { Mostrar } from "./TA5"
import { Link } from "react-router-dom"
export function TA5Pagina() {
    return (
        <>
            <Mostrar></Mostrar>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}