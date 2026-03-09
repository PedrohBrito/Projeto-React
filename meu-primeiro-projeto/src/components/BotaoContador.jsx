import { useState } from "react";

function BotaoContador() {
    const [contador, setContador] = useState(0);
    
    return (
        <>
        <p>Valor: {contador}</p>
        <button onClick={() => setContador(contador + 1)}> Clique Aqui</button>
        <button onClick={() => setContador(contador - 1)}> Clique Aqui</button>
        <button onClick={() => setContador(0)}> Clique Aqui</button>
        </>
    )
}

export default BotaoContador;