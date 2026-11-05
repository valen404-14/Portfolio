import { Card2 } from "./TA2"
import { Link } from "react-router-dom";


export function TA2Pagina() {
    return (
        <>
            <Card2>
                <h1>Hola</h1>
                <p>descripción</p>
            </Card2>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}