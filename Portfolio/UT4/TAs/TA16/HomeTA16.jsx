import { Link } from "react-router-dom";

export function HomeTA16() {
    return (
        <>
        <h1>Home</h1>
            <div>
                <Link to="/TA/TA16/About">Ir a About</Link><br/>
                <Link to="/TA/TA16/Contact">Ir a Contact</Link>
            </div>
            <div>
                <Link to="/">Volver (a la lista de TAs)</Link>
            </div>
        </>
    )
}
