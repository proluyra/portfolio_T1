/* --------------------------------------------------------------------------
   SAUDAÇÃO POR HORÁRIO
   O JavaScript descobre que horas são e escreve a saudação certa na página.
-------------------------------------------------------------------------- */
const agora = new Date(); // Pega a data e a hora atuais do computador
const hora = agora.getHours(); // Extrai só a hora (um número de 0 a 23)
console.log("Hora atual:", hora); // Confere no console se o número está certo

let mensagem; // Cria uma "caixinha" vazia, que será preenchida abaixo

if (hora < 12) {
  mensagem = "Bom dia!"; // Se a hora for menor que 12
} else if (hora < 18) {
  mensagem = "Boa tarde!"; // Senão, se for menor que 18
} else {
  mensagem = "Boa noite!"; // Em qualquer outro caso
}

const saudacao = document.querySelector("#saudacao"); // Localiza o elemento com id="saudacao"
saudacao.textContent = mensagem; // Troca o texto dele pela mensagem escolhida

/* --------------------------------------------------------------------------
   MENU HAMBÚRGUER
   Clicou no ☰: o menu aparece. Clicou de novo: o menu some.
-------------------------------------------------------------------------- */
const botaoMenu = document.querySelector(".menu-toggle"); // Localiza o botão ☰
const menu = document.querySelector(".menu"); // Localiza o menu de links
 
// "Quando o botão for clicado, execute esta função"
botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto"); // Se a classe "aberto" não existe, adiciona; se existe, remove
});
 
// Bônus: fechar o menu ao clicar em um link
const links = document.querySelectorAll(".menu a"); // Localiza TODOS os links do menu
 
links.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto"); // Remove a classe: o menu se fecha
  });
});

/* --------------------------------------------------------------------------
   MODO ESCURO DO SITE
-------------------------------------------------------------------------- */
const botaoTema = document.querySelector("#botao-tema"); // Localiza o botão 🌙

// Função: um bloco de código com nome, que podemos "chamar" quando quisermos
function aplicarTema(escuro) { // "escuro" é o parâmetro: true (verdadeiro) ou false (falso)
  if (escuro) {
    document.body.classList.add("escuro"); // Adiciona a classe: o CSS troca as cores
    botaoTema.textContent = "☀️"; // O botão passa a mostrar o sol
  } else {
    document.body.classList.remove("escuro"); // Remove a classe: voltam as cores de sempre
    botaoTema.textContent = "🌙"; // O botão volta a mostrar a lua
  }
}

botaoTema.addEventListener("click", function () {
  const estaEscuro = document.body.classList.contains("escuro"); // Pergunta: o corpo já tem a classe "escuro"?
  aplicarTema(!estaEscuro); // O "!" significa "o contrário": se estava escuro, fica claro, e vice-versa
  localStorage.setItem("tema", !estaEscuro ? "escuro" : "claro"); // Bônus: guarda a escolha no navegador
});

// Bônus: ao abrir a página, lembra da escolha da última visita
if (localStorage.getItem("tema") === "escuro") {
  aplicarTema(true);
}