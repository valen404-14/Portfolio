import { useState, useEffect } from 'react';

export function Temporizador() {
    const [contador, setContador] = useState(0)

    useEffect(() => {
        const intervalo = setInterval(() => {
            setContador((prev) => prev + 1)
        }, 1000)
        return () => clearInterval(intervalo)
    }, [])
    return (
        <div>
            <h1>Segundos: {contador}</h1>
        </div>
    )
}