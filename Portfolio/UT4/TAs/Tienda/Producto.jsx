import "./Producto.css";

export function Producto({ name="nombre no disponible", emoji = "Imagen no disponible", stock = 0, onClick }) {

    return (
        <div className="contenedorProducto" onClick={onClick}>
            <p className="emoji">{emoji}</p>
            <p className="stock">{stock}</p>
            <p className="nombre">{name}</p>
        </div>
    );
}