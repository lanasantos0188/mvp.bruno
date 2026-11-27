const serviços = [
  {
    nome: "Sobrancelha",
    preco: 35,
    imagem: "imagens/sobrancelha.br.jpg"
  },
  {
    nome: "Depilação",
    preco: 95,
    imagem: "imagens/depilaçao.br.png"
  },
  {
    nome: "Cilios",
    preco: 100,
    imagem: "imagens/cilios.br.jpg"
  },
  {
  nome: "Escovação",
  preco: 80,
  imagem: "imagens/escova.br.jpg"
}
];

// Cria um card reutilizável para cada serviços
function criarCard(serviço) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = serviço.imagem;
  imagem.alt = serviço.nome;

  const nome = document.createElement("h3");
  nome.textContent = serviço.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = serviço.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert("Serviço: " + serviço.nome);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarServicos() {
  const lista = document.getElementById(
    "lista-serviços"
  );

  serviços.forEach(function(serviço) {
    const card = criarCard(serviço);
    lista.appendChild(card);
  });
}

mostrarServicos();