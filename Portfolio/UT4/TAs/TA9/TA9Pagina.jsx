import { Contador2 } from "./TA9"
import { Link } from "react-router-dom"

export function TA9Pagina() {
    return (
        <>
            <Contador2></Contador2>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}