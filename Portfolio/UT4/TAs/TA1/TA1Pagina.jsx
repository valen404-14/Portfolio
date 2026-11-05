import { Card } from "./TA1.jsx"
import { Link } from "react-router-dom";

export function TA1Pagina() {
    return (
        <>
            <Card
                titulo="hola"
                descripcion="adjshf"
                personaAsignada="yo"
                fechaInicio="dfs"
                fechaFin="ñduifs"
            />
            <Card
                titulo="hola2"
                descripcion="adjshf"
                personaAsignada="yo"
                fechaInicio="dfs"
                fechaFin="ñduifs"
            />
            <Card
                titulo="hola3"
                descripcion="adjshf"
                personaAsignada="yo"
                fechaInicio="dfs"
                fechaFin="ñduifs"
            />
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>
    )
}