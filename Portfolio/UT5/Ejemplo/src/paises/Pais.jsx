import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export function Pais() {
    const { codigo } = useParams();
    const [pais, setPais] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch("https://countries.dev/countries?fields=name%2Ccapital%2Cflag&full=true&sort=name&offset=0")
            .then(response => response.json())
            .then(data => {
                const encontrado = data.find(
                    pais =>
                        pais.alpha2Code.toLowerCase() ===
                        codigo.toLowerCase()
                );
                setPais(encontrado);
                setCargando(false);
            })
            .catch(error => {
                console.error("Error en la petición:", error);
                setCargando(false);
            });
    }, [codigo]);
    if (cargando) {
        return <p>Cargando...</p>;
    }
    if (!pais) {
        return <p>País no encontrado</p>;
    }
    return (
        <div style={{
            backgroundColor: "#aa418c",
                                width: "600px",
                                justifyItems: "center",
                                borderRadius: "15px",
                                margin: "20px"
        }}>
            <h1>{pais.name}</h1>
            <h2>{pais.alpha2Code}</h2>
            <img
                src={pais.flags.png}
                alt={pais.name}
                width={200}
            />
            <p>
                Capital: {pais.capital}
            </p>
            <p>
                Región: {pais.region}
            </p>
            <p>
                Población: {pais.population}
            </p>
        </div>
    );
}