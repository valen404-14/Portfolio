import { Link, useNavigate } from "react-router-dom"
import { Verificado } from "./Verificacion/ContextoVerificado"
import { useContext, useEffect } from "react"

export function Protected() {
    const { verificado } = useContext(Verificado)
    const navigate = useNavigate()

    useEffect(() => {
        if (!verificado) {
            navigate("/TA/TA18/Home")
        }
    }, [verificado, navigate])

    return (
        <>
            <h1>Ruta protected</h1>
            <div>
                <Link to="/TA/TA18/Home">Volver a Home</Link>
            </div>
        </>
    )
}