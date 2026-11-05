import { PRODUCTS } from "./listadoProductos.js"
const image = document.getElementById("imgHeader")
const contenedor = document.getElementById("content")
const switchTheme = document.getElementById("switchTheme")
let lista = document.getElementById("lista")
const barraLateral = document.getElementById("barraLateral")

const carrito = [];
function crearProducto(id, name, price, category, image, element) {
    const elementoAExportar = document.createElement("div")
    elementoAExportar.className = "producto"
    const nombre = document.createElement("h1")
    nombre.innerText = name
    const precio = document.createElement("p")
    precio.innerText = price
    const categoria = document.createElement("p")
    categoria.innerText = category
    const img = document.createElement("p")
    img.innerText = image
    elementoAExportar.appendChild(nombre);
    elementoAExportar.appendChild(img)
    elementoAExportar.appendChild(precio);
    elementoAExportar.appendChild(categoria);
    const agregar = document.createElement("p")
    agregar.innerText = "Agregar al carrito"
    agregar.className = "agregarAlCarrito"
    elementoAExportar.appendChild(agregar)
    contenedor.appendChild(elementoAExportar)
    agregar.addEventListener("click", function () {
        carrito.push(element)
        actualizarCarrito()
    })
}
for (const elemento of PRODUCTS) {
    crearProducto(elemento.id, elemento.name, elemento.price, elemento.desc, elemento.img, elemento);
}
function actualizarCarrito() {
    let listaNueva=document.createElement("ol")
    let total=0;
    listaNueva.id="lista"
    for (let producto of carrito) {
        let nuevoElemento = document.createElement("li")
        nuevoElemento.innerText = `${producto.name}: ${producto.price}`
        listaNueva.appendChild(nuevoElemento)
        total+=producto.price;
    }
    barraLateral.replaceChild(listaNueva,lista)
    lista=listaNueva
    document.getElementById("precioTotal").innerText=`Precio total: ${total}`
}
image.addEventListener("click", function () {
    barraLateral.toggleAttribute("shown");
    barraLateral.style.display = barraLateral.hasAttribute("shown") ? "block" : "none"
    document.getElementById("contenedorIconos").style.position = document.getElementById("contenedorIconos").hasAttribute("shown") ? "fixed" : "static"
})
document.getElementById("quitarBarra").addEventListener("click", function () {
    barraLateral.toggleAttribute("shown");
    barraLateral.style.display = barraLateral.hasAttribute("shown") ? "block" : "none"
    document.getElementById("contenedorIconos").style.position = document.getElementById("contenedorIconos").hasAttribute("shown") ? "fixed" : "static"
})
switchTheme.addEventListener("click", function () {
    switchTheme.toggleAttribute("darkMode");
    document.body.style.backgroundColor = switchTheme.hasAttribute("darkMode") ? "#000000" : "#cca586"
})
