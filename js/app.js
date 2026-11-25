// Mural da Turma — incremento da aula de 23/09
// Carregado com defer: quando este código roda, o HTML já está pronto.

// 1. Constantes: valores que não mudam durante a execução
const NOME_DO_MURAL = 'Mural da Turma';
const anoAtual = new Date().getFullYear();

const CHAVE = "vitrine_tenis";

const tenisIniciais = [
    { id: 1, nome: "Nike Dunk", marca: "Nike", preco: 150, tamanho: 42, categoria: "casual", imagem: "docs/img/DunkPanda.png" },
    { id: 2, nome: "Adidas Samba", marca: "Adidas", preco: 200, tamanho: 42, categoria: "casual", imagem: "docs/img/samba.png" },
    { id: 3, nome: "New Balance 550", marca: "New Balance", preco: 250, tamanho: 42, categoria: "casual", imagem: "docs/img/NB550.png" },
    { id: 4, nome: "Adidas Campus", marca: "Adidas", preco: 100, tamanho: 42, categoria: "casual", imagem: "docs/img/adidascampus.png" },
    { id: 5, nome: "Nike SB 58", marca: "Nike", preco: 350, tamanho: 42, categoria: "casual", imagem: "docs/img/nikeb58.png" },
    { id: 6, nome: "Jordan 4", marca: "Jordan", preco: 400, tamanho: 42, categoria: "basquete", imagem: "docs/img/jordan4.png" }
];

let tenis;

try {
    tenis = JSON.parse(localStorage.getItem(CHAVE));
} catch (erro) {
    tenis = null;
}
if (tenis === null) {
    tenis = tenisIniciais;
    salvar();
}


function salvar(){
  localStorage.setItem(CHAVE, JSON.stringify(tenis));
}

const CHAVE_FAV = "vitrine_favoritos";
let favoritos = JSON.parse(localStorage.getItem(CHAVE_FAV)) || [];

function salvarFavoritos() {
    localStorage.setItem(CHAVE_FAV, JSON.stringify(favoritos));
}

const galeria = document.querySelector(".galeria");
const campoBusca = document.querySelector(".busca");

const modal = document.getElementById("modalTenis");
const conteudoModal = document.getElementById("conteudoModal");

let categoriaAtual = "todos";

function renderizarTenis() {
    const busca = campoBusca.value.toLowerCase();
    const marcaSelecionada = document.getElementById("filtroMarca").value;

    const filtrados = tenis.filter(item => {
        const categoriaCorreta =
            categoriaAtual === "todos" ||
            (categoriaAtual === "favoritos" && favoritos.includes(item.id)) ||
            item.categoria === categoriaAtual;

        const buscaCorreta =
            item.nome.toLowerCase().includes(busca) ||
            item.marca.toLowerCase().includes(busca);

        const marcaCorreta =
    marcaSelecionada === "todas" ||
    item.marca.toLowerCase() === marcaSelecionada.toLowerCase();

return categoriaCorreta && buscaCorreta && marcaCorreta;
    });

    const ordem = document.getElementById("ordenar").value;
    if (ordem === "menor") {
        filtrados.sort((a, b) => a.preco - b.preco);
    } else if (ordem === "maior") {
        filtrados.sort((a, b) => b.preco - a.preco);
    }

    galeria.innerHTML = filtrados.map(item => {
        const ehFavorito = favoritos.includes(item.id);

        return `
        <article class="card" data-id="${item.id}" style="cursor: pointer;">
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
            </div>

            <footer class="rodape-card">
                <span class="categoria">${item.categoria}</span>
                <button class="btn-favorito ${ehFavorito ? "ativo" : ""}" data-id="${item.id}" type="button" aria-label="Favoritar">
                    ${ehFavorito ? "♥ Favoritado" : "♡ Favoritar"}
                </button>
            </footer>
        </article>
    `;
    }).join("");

    document.querySelector("#contador").textContent =
        `Exibindo ${filtrados.length} de ${tenis.length} tênis`;
}


document.querySelector("#ano").textContent = anoAtual;

renderizarTenis();

document.querySelectorAll(".filtro").forEach(botao => {
    botao.addEventListener("click", function() {
        categoriaAtual = this.dataset.categoria;

        document.querySelectorAll(".filtro").forEach(b => b.classList.remove("ativo"));
        this.classList.add("ativo");

        renderizarTenis();
    });
});

// Faz a barra de busca filtrar enquanto digita
campoBusca.addEventListener("input", function() {
    renderizarTenis();
});


galeria.addEventListener("click", function(evento) {
    // 1. Verifica se o clique foi no botão de favoritar
    const btnFav = evento.target.closest(".btn-favorito");
    if (btnFav) {
        const id = Number(btnFav.dataset.id);
        if (favoritos.includes(id)) {
            favoritos = favoritos.filter(favId => favId !== id);
        } else {
            favoritos.push(id);
        }
        salvarFavoritos();
        renderizarTenis();
        return; // Encerra aqui para não abrir o modal junto
    }

    // 2. Se não foi no botão, verifica se clicou no card para abrir o modal
    const card = evento.target.closest(".card");
    if (card) {
        const id = Number(card.dataset.id);
        const item = tenis.find(t => t.id === id);
        if (!item) return;

        conteudoModal.innerHTML = `
            <div class="modal-corpo">
                <button type="button" id="fecharModal" class="fechar-modal">✕</button>
                <div class="capa" style="height: 320px;">
                    ${item.imagem
                        ? `<img src="${item.imagem}" alt="${item.nome}" onerror="this.parentElement.innerHTML='<div>Sem imagem</div>'">`
                        : `<div>Sem imagem</div>`}
                </div>
                <div class="corpo">
                    <h2 class="titulo" style="font-size: 1.5rem;">${item.nome}</h2>
                    <p class="marca">${item.marca} • Categoria: ${item.categoria}</p>
                    <p class="preco" style="font-size: 1.4rem; font-weight: bold;">R$ ${item.preco.toFixed(2).replace(".", ",")}</p>
                    <p class="tamanho">Numeração disponível: <strong>${item.tamanho}</strong></p>
                </div>
            </div>
        `;
        modal.showModal();
    }
});


modal.addEventListener("click", function(evento) {
    if (evento.target === modal || evento.target.id === "fecharModal") {
        modal.close();
    }
});

document.getElementById("ordenar").addEventListener("change", renderizarTenis);
document.getElementById("filtroMarca").addEventListener("change", renderizarTenis);

console.log(`[${NOME_DO_MURAL}] script carregado`);
console.table({ totalDeTenis: tenis.length, anoAtual });

const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", function() {
    btnTopo.classList.toggle("visivel", window.scrollY > 300);
}, { passive: true });

btnTopo.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const btnTema = document.getElementById("btnTema");
const CHAVE_TEMA = "vitrine_tema";

function aplicarTema(escuro) {
    document.body.classList.toggle("tema-escuro", escuro);
    btnTema.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";
}

// Restaura a preferência salva
aplicarTema(localStorage.getItem(CHAVE_TEMA) === "escuro");

btnTema.addEventListener("click", function() {
    const escuro = !document.body.classList.contains("tema-escuro");
    aplicarTema(escuro);
    localStorage.setItem(CHAVE_TEMA, escuro ? "escuro" : "claro");
});