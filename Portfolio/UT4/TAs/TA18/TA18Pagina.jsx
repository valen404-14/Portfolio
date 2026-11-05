import { useState } from "react";
import { Link } from "react-router-dom";
import { HomeTA18 } from "./HomeTA18";
import { Protected } from "./Protected";
import { NoProtected } from "./NoProtected";
import { Route, Routes } from "react-router-dom";
import { Verificado } from "./Verificacion/ContextoVerificado";

export function TA18Pagina() {
    const [verificado, setVerificado] = useState(false)

    return (
        <Verificado.Provider value={{ verificado, setVerificado }}>
            <Routes>
                <Route path="/" element={<HomeTA18 />} />
                <Route path="/Home" element={<HomeTA18 />} />
                <Route path="/Protected" element={<Protected />} />
                <Route path="/NoProtected" element={<NoProtected />} />
            </Routes>
        </Verificado.Provider>
    )
}