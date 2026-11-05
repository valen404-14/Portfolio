import { useState, useEffect } from "react";

import { Producto } from "./Producto";
import "./Pagina.css";
import { SideBar } from "./SideBar";
import { Header } from "./Header";
import { Link } from "react-router-dom";


export function Pagina() {
    const [productos, setProductos] = useState([]);
    const [contador, setContador] = useState({});
    useEffect(() => {
        async function cargarProductos() {
            const response = await fetch("http://localhost:3000/foods");
            const data = await response.json();
            setProductos(Object.values(data));
        }
        cargarProductos();
    }, []);

    async function apretarProducto(elemento) {
        if (elemento.quantity <= 0) {
            return;
        }
        const cantidadActual = contador[elemento.id] || 0;
        setContador({
            ...contador,
            [elemento.id]: cantidadActual + 1
        });
        const nuevoStock = elemento.quantity - 1;
        await fetch(`http://localhost:3000/foods/${elemento.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quantity: nuevoStock
            })
        });
        setProductos(
            productos.map((producto) =>
                producto.id === elemento.id
                    ? { ...producto, quantity: nuevoStock }
                    : producto
            )
        );
    }

    function eliminarProducto(id) {
        const cantidadActual = contador[id] || 0;
        if (cantidadActual <= 0) {
            return;
        }
        setContador({
            ...contador,
            [id]: cantidadActual - 1
        });
        const producto = productos.find(
            (producto) => producto.id === id
        );
        const nuevoStock = producto.quantity + 1;
        fetch(`http://localhost:3000/foods/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                quantity: nuevoStock
            })
        });
        setProductos(
            productos.map((producto) =>
                producto.id === id
                    ? { ...producto, quantity: nuevoStock }
                    : producto
            )
        );
    }
    return (
        <div className="contenedorMegaGeneral">
            <Header/>
            <div className="contenedor">
                <div className="contenedorTodosLosProductos">
                    {productos.map((elemento) => (
                        <Producto
                            key={elemento.id}
                            emoji={elemento.icon}
                            stock={elemento.quantity}
                            name={elemento.name}
                            onClick={() => apretarProducto(elemento)}
                        />
                    ))}
                </div>
                <SideBar
                    productos={productos}
                    contador={contador}
                    eliminarProducto={eliminarProducto}
                />
            </div>
            <div>
                <Link to="/">Volver</Link>
            </div>
        </div>
    );
}