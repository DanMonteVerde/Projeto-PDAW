
// Mural da Turma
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

// Recupera os tênis salvos
let tenis;

try {
    tenis = JSON.parse(localStorage.getItem(CHAVE));
} catch (erro) {
    tenis = null;
}

if (!Array.isArray(tenis)) {
    tenis = tenisIniciais;
    salvar();
}

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(tenis));
}

// Elementos da página
const galeria = document.querySelector(".galeria");
const campoBusca = document.querySelector(".busca");
const formulario = document.getElementById("formTenis");

let categoriaAtual = "todos";

// ==============================
// RENDERIZAÇÃO DA VITRINE
// ==============================

function renderizarTenis() {

    // Se não estiver na página da vitrine, não executa
    if (!galeria || !campoBusca) return;

    const busca = campoBusca.value.toLowerCase();

    const filtrados = tenis.filter(item => {

        const categoriaCorreta =
            categoriaAtual === "todos" ||
            item.categoria === categoriaAtual;

        const buscaCorreta =
            item.nome.toLowerCase().includes(busca) ||
            item.marca.toLowerCase().includes(busca);

        return categoriaCorreta && buscaCorreta;
    });

    const ordenador = document.getElementById("ordenar");
    const ordem = ordenador ? ordenador.value : "padrao";

    if (ordem === "menor") {
        filtrados.sort((a, b) => a.preco - b.preco);
    } else if (ordem === "maior") {
        filtrados.sort((a, b) => b.preco - a.preco);
    }

    galeria.innerHTML = filtrados.map(item => `
        <article class="card">

            <div class="capa">
                ${item.imagem
                    ? `<img src="${item.imagem}" alt="${item.nome}">`
                    : `<div>Sem imagem</div>`}
            </div>

            <div class="corpo">
                <h2 class="titulo">${item.nome}</h2>
                <p class="marca">${item.marca}</p>
                <p class="preco">
                    R$ ${Number(item.preco).toFixed(2).replace(".", ",")}
                </p>
                <p class="tamanho">Tamanho: ${item.tamanho}</p>
                <p class="categoria">${item.categoria}</p>
            </div>

            <footer class="rodape-card">
                <button class="excluir" data-id="${item.id}" type="button">
                    Excluir
                </button>
            </footer>

        </article>
    `).join("");

    const contador = document.getElementById("contador");

    if (contador) {
        contador.textContent = `${tenis.length} tênis publicados`;
    }
}

// ==============================
// CADASTRO DE TÊNIS
// ==============================

// Só executa se o formulário existir
if (formulario) {

    formulario.addEventListener("submit", function(evento) {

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

        alert("Tênis cadastrado com sucesso!");

        formulario.reset();

    });

}

// ==============================
// FILTROS
// ==============================

document.querySelectorAll(".filtro").forEach(botao => {

    botao.addEventListener("click", function() {

        categoriaAtual = this.dataset.categoria;

        document.querySelectorAll(".filtro").forEach(b => {
            b.classList.remove("ativo");
        });

        this.classList.add("ativo");

        renderizarTenis();

    });

});

// ==============================
// BUSCA
// ==============================

if (campoBusca) {
    campoBusca.addEventListener("input", renderizarTenis);
}

// ==============================
// EXCLUIR TÊNIS
// ==============================

if (galeria) {

    galeria.addEventListener("click", function(evento) {

        if (evento.target.classList.contains("excluir")) {

            const id = Number(evento.target.dataset.id);

            tenis = tenis.filter(item => item.id !== id);

            salvar();

            renderizarTenis();

        }

    });

}

// ==============================
// ORDENAÇÃO
// ==============================

const ordenador = document.getElementById("ordenar");

if (ordenador) {
    ordenador.addEventListener("change", renderizarTenis);
}

// ==============================
// ANO DO RODAPÉ
// ==============================

const elementoAno = document.querySelector("#ano");

if (elementoAno) {
    elementoAno.textContent = anoAtual;
}

// Inicializa a vitrine somente quando ela existe
renderizarTenis();

console.log(`[${NOME_DO_MURAL}] script carregado`);
console.table({
    totalDeTenis: tenis.length,
    anoAtual
});
