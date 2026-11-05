import { useState } from "react"
export function Tareas3() {
    const [lista, setLista] = useState([])
    const [texto, setTexto] = useState("")
    const [indiceEditando, setIndiceEditando] = useState(null)
    const [textoEditado, setTextoEditado] = useState("")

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
    function iniciarEdicion(index, elemento) {
        setIndiceEditando(index)
        setTextoEditado(elemento)
    }
    function guardarEdicion(index) {
        const nuevaLista = [...lista]
        nuevaLista[index] = textoEditado
        setLista(nuevaLista)
        setIndiceEditando(null)
        setTextoEditado("")
    }
    return (
        <>
            <input type="text" value={texto} onChange={manejarCambio}></input>
            <button onClick={agregarElemento}>Agregar</button>
            <ul>
                {lista.map((elemento, index) => (
                    <li key={index}>
                        {indiceEditando === index ? (
                            <>
                                <input type="text" value={textoEditado} onChange={(e) => setTextoEditado(e.target.value)} />
                                <button onClick={() => guardarEdicion(index)}>Guardar</button>
                            </>
                        ) : (
                            <>
                                {elemento}
                                <button onClick={() => iniciarEdicion(index, elemento)}>Editar</button>
                                <button onClick={() => eliminarProducto(elemento)}>Eliminar</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </>
    )
}