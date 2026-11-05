import './TA1.css'
export function Card({titulo, descripcion, personaAsignada, fechaInicio, fechaFin}){
    return(<div className="contenedorGeral">
        <h1>{titulo}</h1>
        <p>{ descripcion}</p>
        <p>{personaAsignada}</p>
        <p>{`${fechaInicio} - ${fechaFin}`}</p>
    </div>)
}