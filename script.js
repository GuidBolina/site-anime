let cardContainer = document.querySelector(".card-container")
let campoBusca = document.querySelector("div input"); // Captura o input de busca
let botaoBusca = document.querySelector("#botao-busca"); // Captura o botão de busca
let dados = [];

// Função para inicializar a aplicação: busca os dados e configura os eventos
async function inicializar() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    rederizarCards(dados);

    // Adiciona um "escutador" de eventos que aciona a busca a cada tecla digitada
    campoBusca.addEventListener("keyup", buscar);
    // Adiciona um "escutador" de eventos para o clique no botão
    botaoBusca.addEventListener("click", buscar);
}

inicializar(); // Chama a função de inicialização quando o script é carregado

function buscar() {
    const termoBusca = campoBusca.value.toLowerCase(); // Pega o valor e converte para minúsculo

    const dadosFiltrados = dados.filter(dado => {
        // Verifica se o nome ou a descrição (em minúsculo) incluem o termo da busca
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descrição.toLowerCase().includes(termoBusca);
    });

    rederizarCards(dadosFiltrados);
}

function rederizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descrição}</p>
        <a href="${dado.link}" target="_blank">Assista aqui</a>
        `
        cardContainer.appendChild(article);
    }
}