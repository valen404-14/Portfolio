import { Usuarios } from "./TA10"
import { Link } from "react-router-dom"
export function TA10Pagina(){
    return(
        <>
        <Usuarios></Usuarios>
        <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}