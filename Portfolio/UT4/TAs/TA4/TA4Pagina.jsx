import { Contador } from "./TA4"
import { Link } from "react-router-dom"
export function TA4Pagina(){
    return(
        <>
            <Contador></Contador>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}