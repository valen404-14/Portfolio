import { useState } from "react"
export function Tareas2() {
    const [lista, setLista] = useState([])
    const [texto, setTexto] = useState("")
    function agregarElemento() {
        setLista([...lista, texto])
        setTexto("")
    }
    function manejarCambio(event) {
        setTexto(event.target.value)
    }
    function eliminarProducto(element) {
        setLista(lista.filter((elemento) => elemento !== element))
    }
    return (
        <>
            <input type="text" value={texto} onChange={manejarCambio}></input>
            <button onClick={agregarElemento}>Agregar</button>
            <ul>
                {lista.map((elemento, index) => (<li key={index}>{elemento}<button onClick={() => eliminarProducto(elemento)}>Eliminar</button></li>))}
            </ul>
        </>
    )
}