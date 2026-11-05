import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export function Producto() {
    const { codigo } = useParams();

    return (
        <div style={{
            backgroundColor: "#aa418c",
                                width: "600px",
                                justifyItems: "center",
                                borderRadius: "15px",
                                margin: "20px"
        }}>
            <h1>{codigo}</h1>

        </div>
    );
}