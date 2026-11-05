async function hola() {
    const result= await fetch("https://api.thecatapi.com/v1/images/search", {
        method: "GET"
    }).then(response => response.json())
    .then(data => {
        console.log(data);
    });
    
}
export default await hola;

fetch("https://api.thecatapi.com/v1/images/search", {
    method: "GET"
}).then(response => response.json())
    .then(data => {
        document.getElementById("aModificar").setAttribute("src", data[0].url);
    }).catch(error => console.error("Error en la petición:", error));


fetch("https://countries.dev/cities?country=FR", {
    method: "GET"
}).then(response => response.json())
    .then(data => {
        console.log(data)
        data.sort
        for (const elemento of data) {
            const paragraph = document.createElement("p");
            document.getElementById("megaContenedor").appendChild(paragraph)
            paragraph.innerText = `${elemento.name}: Tiene una población de ${elemento.population} personas`;
            paragraph.style.backgroundColor = "#b2c4ff"
            console.log(elemento.name)
        }
    }).catch(error => console.error("Error en la petición:", error));


fetch("https://countries.dev/region/Americas", {
    method: "GET"
}).then(response => response.json())
    .then(data => {
        console.log(data)
        for (const elemento of data) {
            const contenedor = document.createElement("div")
            const paragraph = document.createElement("p");
            const image = document.createElement("img")
            paragraph.innerText = `${elemento.name}: Código ${elemento.alpha2Code}.`;
            contenedor.style.backgroundColor = "#e0b0ff"
            image.setAttribute("src", `${elemento.flags.svg}`)
            console.log(elemento.name)
            console.log(elemento.flags.svg)
            contenedor.appendChild(paragraph)
            contenedor.appendChild(image)
            document.getElementById("megaContenedor").appendChild(contenedor)
        }
    }).catch(error => console.error("Error en la petición:", error))