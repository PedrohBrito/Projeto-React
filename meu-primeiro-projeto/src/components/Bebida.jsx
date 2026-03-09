function bebida() {
    const bebida1 = {nome: "Latinha", preco: 8.0};
    const bebida2 = {nome: "Suco Natural", preco: 12.0};

    return (
        <>
        <h2>Cardápio de Bebidas</h2>
        <li>{bebida1.nome} - R$ {bebida1.preco.toFixed(2)}</li>
        <li>{bebida2.nome} - R$ {bebida2.preco.toFixed(2)}</li>
        </>
    )}

export default bebida;