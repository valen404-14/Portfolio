import { useEffect , useState} from "react"

export function Usuarios(){
    const [listaUsuarios, setUsuarios]=useState([])
    useEffect(()=>{
            async function cargarUsuarios() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            console.log(data)
            setUsuarios(Object.values(data));
            }
            cargarUsuarios()
        }, []);
    return(
        <>
        <ol>
            <li>Hola</li>
            {listaUsuarios.map((elemento, index)=>(<li key={index}>Nombre de usuario: {elemento.username}. Mail: {elemento.email}</li>))}
        </ol>
        </>
    )
}