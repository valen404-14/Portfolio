import { Link } from "react-router-dom"
export function NoProtected() {
    return (
        <>
            <h1>Ruta no protected</h1>
            <div>
                <Link to="/TA/TA18/Home">Volver a Home</Link>
            </div>
        </>


    )
}