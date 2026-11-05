import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export function Home() {
    const [paises, setPaises] = useState([]);
    const [cargando, setCargando] = useState(true);
    useEffect(() => {
        fetch("https://countries.dev/countries?fields=name%2Ccapital%2Cflag&full=true&sort=name&offset=0")
            .then(response => response.json())
            .then(data => {
                setPaises(data);
                setCargando(false);
            })
            .catch(error => {
                console.error("Error en la petición:", error);
                setCargando(false);
            });
    }, []);
    if (cargando) {
        return <p>Cargando países...</p>;
    }
    return (
        <div style={{backgroundColor:"#fba4ba"}}>
            <div className="contenedorTodosLosProductos" style={{display:"flex", flexWrap:"wrap"}}>
                {paises.map(pais => (
                    <Link
                        key={pais.alpha2Code}
                        to={`/countries/${pais.alpha2Code}`}
                        style={{
                            textDecoration: "none",
                            color: "inherit"
                        }}
                    >

                        <div
                            style={{
                                backgroundColor: "#4e8fbd",
                                width: "400px",
                                height:"200px",
                                justifyItems: "center",
                                borderRadius: "15px",
                                cursor: "pointer",
                                margin: "20px"
                            }}
                        >
                            <h1>{pais.name}</h1>
                            <h2>{pais.alpha2Code}</h2>
                            <img
                                src={pais.flags.png}
                                alt={pais.name}
                                width={100}
                            />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
