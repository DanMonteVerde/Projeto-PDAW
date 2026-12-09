import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

let tenis = [];

const colecaoTenis = collection(db, "tenis");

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
                <button class="editar" data-id="${item.firestoreId}" type="button">Editar</button>
                <button class="excluir" data-id="${item.firestoreId}" type="button">Excluir</button>
            </footer>
        </article>
    `).join("");
}

form.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const dadosForm = {
        id: Date.now(),
        nome: document.getElementById("nome").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        tamanho: Number(document.getElementById("tamanho").value),
        categoria: document.getElementById("categoria").value.toLowerCase(),
        imagem: document.getElementById("imagem").value.trim()
    };

    try {
        if (idEmEdicao === null) {
            await addDoc(colecaoTenis, dadosForm);
            console.log("Tênis cadastrado com sucesso!");
        } else {
            await updateDoc(doc(db, "tenis", idEmEdicao), dadosForm);
            console.log("Tênis atualizado com sucesso!");
        }

        cancelarEdicao();

    } catch (erro) {
        console.error("Erro ao cadastrar tênis:", erro);
    }
});

onSnapshot(colecaoTenis, (snapshot) => {
    tenis = snapshot.docs.map((documento) => {
        return {
            ...documento.data(),
            firestoreId: documento.id
        };
    });

    renderizarAdmin();

    console.log("Dados do painel administrativo atualizados.");
    console.table(tenis);

}, (erro) => {
    console.error("Erro ao carregar tênis:", erro);
});

galeriaAdm.addEventListener("click", function(evento) {
    if (evento.target.classList.contains("editar")) {
        const id = evento.target.dataset.id;

        const item = tenis.find(
            item => item.firestoreId === id
        );

        if (!item) return;

        idEmEdicao = id;

        document.getElementById("nome").value = item.nome;
        document.getElementById("marca").value = item.marca;
        document.getElementById("preco").value = item.preco;
        document.getElementById("tamanho").value = item.tamanho;
        document.getElementById("categoria").value = item.categoria;
        document.getElementById("imagem").value = item.imagem || "";

        tituloForm.textContent = "Editar tênis";
        btnSubmit.textContent = "Salvar alterações";
        btnCancelar.hidden = false;
    }

    if (evento.target.classList.contains("excluir")) {
        const id = evento.target.dataset.id;

        if (confirm("Deseja realmente excluir este tênis?")) {
            deleteDoc(doc(db, "tenis", id))
                .then(() => {
                    console.log("Tênis excluído com sucesso!");
                })
                .catch((erro) => {
                    console.error("Erro ao excluir tênis:", erro);
                });
        }
    }
});



