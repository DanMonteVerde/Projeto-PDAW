// Mural da Turma — incremento da aula de 23/09
// Carregado com defer: quando este código roda, o HTML já está pronto.

// 1. Constantes: valores que não mudam durante a execução
const NOME_DO_MURAL = 'Mural da Turma';
const anoAtual = new Date().getFullYear();

// 2. Lendo o que já existe na página
const cards = document.querySelectorAll('.card');
const totalDeProjetos = cards.length;

let cotacaoDolar = 5.40;

const digitado = window.prompt("Qual a cotação do dólar hoje? (ex.: 5,40)");

if (digitado !== null) {                              // null = clicou em Cancelar
  const valor = Number(digitado.replace(",", "."));   // aceita vírgula ou ponto
  if (valor > 0) {
    cotacaoDolar = valor;
  } else {
    window.alert(`Valor inválido. Usando a cotação padrão: ${cotacaoDolar.toFixed(2)}`);
  }
}

// Preço em reais: UMA variável para cada item
const tenis1 = 150
const tenis2 = 200
const tenis3 = 250
const tenis4 = 100
const tenis5 = 350
const tenis6 = 400

function atualizarPrecos(){

  // Cada item escreve o próprio valor na tela, com string formatada
  document.getElementById("valTenis1").textContent = `BRL ${tenis1.toFixed(2)}`;
  document.getElementById("usdTenis1").textContent = `USD ${(tenis1 / cotacaoDolar).toFixed(2)}`;

  document.getElementById("valTenis2").textContent = `BRL ${tenis2.toFixed(2)}`;
  document.getElementById("usdTenis2").textContent = `USD ${(tenis2 / cotacaoDolar).toFixed(2)}`;

  document.getElementById("valTenis3").textContent = `BRL ${tenis3.toFixed(2)}`;
  document.getElementById("usdTenis3").textContent = `USD ${(tenis3 / cotacaoDolar).toFixed(2)}`;

  document.getElementById("valTenis4").textContent = `BRL ${tenis4.toFixed(2)}`;
  document.getElementById("usdTenis4").textContent = `USD ${(tenis4 / cotacaoDolar).toFixed(2)}`;

  document.getElementById("valTenis5").textContent = `BRL ${tenis5.toFixed(2)}`;
  document.getElementById("usdTenis5").textContent = `USD ${(tenis5 / cotacaoDolar).toFixed(2)}`;

  document.getElementById("valTenis6").textContent = `BRL ${tenis6.toFixed(2)}`;
  document.getElementById("usdTenis6").textContent = `USD ${(tenis6 / cotacaoDolar).toFixed(2)}`;
}
atualizarPrecos();

document.getElementById("btnAplicarCotacao").addEventListener("click", function () {
  const valor = Number(document.getElementById("campoCotacao").value);
  if (valor > 0) {
    cotacaoDolar = valor;
    atualizarPrecos();
  }
});

// 3. let: o texto depende do total, então é decidido abaixo
let mensagem;
if (totalDeProjetos === 0) {
  mensagem = 'Nenhum projeto publicado ainda';
} else if (totalDeProjetos === 1) {
  mensagem = '1 projeto publicado';
} else {
  mensagem = `${totalDeProjetos} projetos publicados`;
}

// 4. Escrevendo na página
document.querySelector('#contador').textContent = mensagem;
document.querySelector('#ano').textContent = anoAtual;

// 5. Registro para depuração
console.log(`[${NOME_DO_MURAL}] script carregado`);
console.table({ totalDeProjetos, anoAtual, mensagem });