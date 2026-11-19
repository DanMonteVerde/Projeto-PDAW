let tenis;
document.getElementById("formTenis").addEventListener("submit", function(evento) {
    evento.preventDefault();

    const novoTenis = {
        id: Date.now(),
        nome: document.getElementById("nome").value,
        marca: document.getElementById("marca").value,
        preco: Number(document.getElementById("preco").value),
        tamanho: Number(document.getElementById("tamanho").value),
        categoria: document.getElementById("categoria").value.toLowerCase(),
        imagem: document.getElementById("imagem").value
    };

    tenis.push(novoTenis);
    salvar();
    renderizarTenis();

    this.reset();
});