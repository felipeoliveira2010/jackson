function cafe() {
    fetch('dados.json')
    .then(response => response.json())
    .then(dadinho =>{
        document.getElementById('destinho').innerHTML 
        `<div class="card">
            <img src="img/` + dadinho.imagem+`"alt="">
            <h3>`+dadinho.nome+` </h3>
            <p>`+dadinho.descricao+` </p>
            <a hrfe="`+dadinho.endereco+`">
                <button type="button">saiba mais</button>
            </a>
            </div>`;
    )}
}