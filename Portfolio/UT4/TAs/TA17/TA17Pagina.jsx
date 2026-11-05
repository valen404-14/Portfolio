import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export function TA17Pagina() {
    const productos=[
        {'id':1, 'emoji': '🍍'},
        {'id':2, 'emoji': '🫐'},
        {'id':3, 'emoji': '🍉'},
        {'id':4, 'emoji': '🥥'},
        {'id':5, 'emoji': '🍅'},
        {'id':6, 'emoji': '🌶️'},
        {'id':7, 'emoji': '🥑'},
        {'id':8, 'emoji': '🍒'},
        {'id':9, 'emoji': '🍏'},
        {'id':10, 'emoji': '🍑'}
    ]
    return (
        <div style={{backgroundColor:"#fba4ba"}}>
            <div className="contenedorTodosLosProductos" style={{display:"flex", flexWrap:"wrap"}}>
                {productos.map(element => (
                    <Link
                        key={element.id}
                        to={`/TA/TA17/${element.id}${element.emoji}`}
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
                            <h1>{element.emoji}</h1>
                            <h2>{element.id}</h2>
                        </div>
                    </Link>
                ))}
            </div>
            <div>
                <Link to="/">Volver (a la lista de TAs)</Link>
            </div>
        </div>
    );
}
