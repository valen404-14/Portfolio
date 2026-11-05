import { NombreContext } from "./Contexto"
import { NombreContexto } from "./NombreContexto"

export function TA12Pagina() {
    return (
        <>
            <NombreContexto />
            <NombreContexto />
            <NombreContext.Provider value="María">
                <NombreContexto />
                <NombreContexto />
            </NombreContext.Provider>
            <NombreContext.Provider value="Hola">
                <NombreContexto />
                <NombreContexto />
            </NombreContext.Provider>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </>

    )
}