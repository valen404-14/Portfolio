import "./SideBar.css";

export function SideBar({
    productos,
    contador,
    eliminarProducto
}) {

    let total = 0;

    return (
        <div className="contenedorGeneral">

            <h1>Cuenta:</h1>

            {productos.map((elemento) => {

                const cantidad = contador[elemento.id] || 0;

                if (cantidad > 0) {

                    total += elemento.price * cantidad;

                    return (
                        <div key={elemento.id} className="contenedorProductoSeleccionado">

                            <p>
                                {elemento.icon} x {cantidad} - $
                                {elemento.price * cantidad}
                            </p>

                            <button
                                onClick={() =>
                                    eliminarProducto(elemento.id)
                                }
                            >
                                Eliminar uno
                            </button>

                        </div>
                    );
                }

                return null;
            })}

            <h2>Total: ${total}</h2>

        </div>
    );
}