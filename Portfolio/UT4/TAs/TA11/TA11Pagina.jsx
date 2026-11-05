import { Temporizador } from "./TA11";
import { Link } from "react-router-dom";
export function TA11Pagina() {
    return (
        <>
            <Temporizador></Temporizador>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}