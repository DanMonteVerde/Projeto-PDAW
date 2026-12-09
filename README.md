# 👟 Vitrine do Tênis

> *"O tênis perfeito para cada versão de você está na nossa vitrine."*

Catálogo web interativo desenvolvido para a disciplina de **PDAW 1 (2026)**, com vitrine pública sincronizada em tempo real e painel administrativo integrado ao **Firebase Cloud Firestore**.

![Tela inicial](docs/img/Captura%20de%20tela%202026-10-07%20214516.png)

## ✨ Funcionalidades

### Vitrine (`index.html`)
- **Sincronização em tempo real:** carregamento automático dos tênis cadastrados no Cloud Firestore (`onSnapshot`).
- **Busca e filtros combinados:** pesquisa por nome ou marca em tempo real, filtro por categoria (`Corrida`, `Casual`, `Basquete`, `Favoritos`) e filtro por marca (`Nike`, `Adidas`, `New Balance`, `Jordan`).
- **Ordenação:** exibição padrão, menor preço ou maior preço.
- **Sistema de favoritos:** salvamento local via `localStorage` com aba dedicada.
- **Modal de detalhes:** visualização ampliada do produto usando o elemento nativo `<dialog>`.
- **Modo claro e escuro:** alternância de tema com preferência salva no `localStorage`.
- **Interface responsiva:** layout mobile-first com CSS Grid, Flexbox, contador dinâmico de itens e botão de voltar ao topo.

### Painel Administrativo (`adm.html`)
- **CRUD completo no Firestore:** cadastro, edição e exclusão de tênis (`addDoc`, `updateDoc`, `deleteDoc`) com atualização instantânea na tela.

## 🛠️ Tecnologias

- **HTML5** (semântico + `<dialog>`)
- **CSS3** (Grid, Flexbox, `@keyframes` e tema escuro)
- **JavaScript (ES Modules)**
- **Firebase Cloud Firestore** (banco de dados NoSQL em tempo real)
- **Firebase Hosting** (hospedagem estática e página `404.html`)

## 📁 Estrutura de pastas

```text
projeto/
├── .firebaserc
├── firebase.json
├── README.md
└── public/
    ├── index.html          # Página principal (vitrine)
    ├── adm.html            # Painel administrativo (CRUD)
    ├── 404.html            # Página de erro personalizada
    ├── CSS/
    │   └── style.css       # Estilos globais, responsividade e modo escuro
    ├── js/
    │   ├── firebase.js     # Configuração e inicialização do Firebase/Firestore
    │   ├── app.js          # Lógica da vitrine, filtros, modal, favoritos e tema
    │   └── test.js         # Lógica do painel administrativo
    └── docs/
        └── img/            # Imagens decorativas e capturas de tela