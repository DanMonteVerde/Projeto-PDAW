const CHAVE = "vitrine_tenis";

const tenisIniciais = [
    { id: 1, nome: "Nike Dunk", marca: "Nike", preco: 150, tamanho: 42, categoria: "casual", imagem: "docs/img/DunkPanda.png" },
    { id: 2, nome: "Adidas Samba", marca: "Adidas", preco: 200, tamanho: 42, categoria: "casual", imagem: "docs/img/samba.png" },
    { id: 3, nome: "New Balance 550", marca: "New Balance", preco: 250, tamanho: 42, categoria: "casual", imagem: "docs/img/NB550.png" },
    { id: 4, nome: "Adidas Campus", marca: "Adidas", preco: 100, tamanho: 42, categoria: "casual", imagem: "docs/img/adidascampus.png" },
    { id: 5, nome: "Nike SB 58", marca: "Nike", preco: 350, tamanho: 42, categoria: "casual", imagem: "docs/img/nikeb58.png" },
    { id: 6, nome: "Jordan 4", marca: "Jordan", preco: 400, tamanho: 42, categoria: "basquete", imagem: "docs/img/jordan4.png" }
];

let tenis = JSON.parse(localStorage.getItem(CHAVE));
if (!tenis) {
    tenis = tenisIniciais;
    salvar();
}

const form = document.getElementById("formTenis");
const galeriaAdm = document.getElementById("galeriaAdm");

let idEmEdicao = null;
const btnSubmit = document.getElementById("btnSubmit");
const btnCancelar = document.getElementById("btnCancelar");
const tituloForm = document.getElementById("tituloForm");

function cancelarEdicao() {
    idEmEdicao = null;
    form.reset();
    tituloForm.textContent = "Publicar novo tênis";
    btnSubmit.textContent = "Publicar tênis";
    btnCancelar.hidden = true;
}

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(tenis));
}

function renderizarAdmin() {
    galeriaAdm.innerHTML = tenis.map(item => `
        <article class="card">
            <div class="capa">
                ${item.imagem
                    ? `<img src="${item.imagem}" alt="${item.nome}" onerror="this.parentElement.innerHTML='<div>Sem imagem</div>'">`
                    : `<div>Sem imagem</div>`}
            </div>
            <div class="corpo">
                <h2 class="titulo">${item.nome}</h2>
                <p class="marca">${item.marca}</p>
                <p class="preco">R$ ${item.preco.toFixed(2).replace(".", ",")}</p>
                <p class="tamanho">Tamanho: ${item.tamanho}</p>
                <p class="categoria">${item.categoria}</p>
            </div>
            <footer class="rodape-card">
                <button class="editar" data-id="${item.id}" type="button">Editar</button>
                <button class="excluir" data-id="${item.id}" type="button">Excluir</button>
            </footer>
        </article>
    `).join("");
}

form.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const dadosForm = {
        nome: document.getElementById("nome").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        tamanho: Number(document.getElementById("tamanho").value),
        categoria: document.getElementById("categoria").value.toLowerCase(),
        imagem: document.getElementById("imagem").value.trim()
    };

    if (idEmEdicao !== null) {
        tenis = tenis.map(item => item.id === idEmEdicao ? { id: idEmEdicao, ...dadosForm } : item);
        cancelarEdicao();
    } else {
        tenis.push({ id: Date.now(), ...dadosForm });
        this.reset();
    }

    salvar();
    renderizarAdmin();
});

galeriaAdm.addEventListener("click", function(evento) {
    if (evento.target.classList.contains("excluir")) {
        const id = Number(evento.target.dataset.id);
        tenis = tenis.filter(item => item.id !== id);
        salvar();
        renderizarAdmin();
    }

    if (evento.target.classList.contains("editar")) {
    const id = Number(evento.target.dataset.id);
    const alvo = tenis.find(item => item.id === id);
    if (!alvo) return;

    idEmEdicao = id;
    document.getElementById("nome").value = alvo.nome;
    document.getElementById("marca").value = alvo.marca;
    document.getElementById("preco").value = alvo.preco;
    document.getElementById("tamanho").value = alvo.tamanho;
    document.getElementById("categoria").value = alvo.categoria;
    document.getElementById("imagem").value = alvo.imagem;

    tituloForm.textContent = `Editando: ${alvo.nome}`;
    btnSubmit.textContent = "Salvar alterações";
    btnCancelar.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}
});

btnCancelar.addEventListener("click", cancelarEdicao);

renderizarAdmin();