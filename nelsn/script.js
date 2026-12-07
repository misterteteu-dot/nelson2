const pesquisas = [
    {
      titulo: "Lixo eletrônico",
      categoria: "Negativo",
      descricao: "Computadores, celulares e baterias descartados incorretamente podem liberar substâncias tóxicas e contaminar o solo e a água.",
      imagem: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700",
      link: "https://www.unep.org/pt-br"
    },
    {
      titulo: "Consumo de energia",
      categoria: "Negativo",
      descricao: "Computadores e data centers precisam de energia elétrica para funcionar. O aumento da tecnologia também aumenta essa demanda.",
      imagem: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700",
      link: "https://www.iea.org/"
    },
    {
      titulo: "Consumo de água",
      categoria: "Negativo",
      descricao: "Alguns centros de dados utilizam água em sistemas de refrigeração para evitar o superaquecimento dos servidores.",
      imagem: "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=700",
      link: "https://www.unep.org/pt-br"
    },
    {
      titulo: "Extração de minerais",
      categoria: "Negativo",
      descricao: "A fabricação de aparelhos eletrônicos utiliza minerais como lítio, cobre e ouro. A mineração pode provocar desmatamento e poluição.",
      imagem: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=700",
      link: "https://www.gov.br/mcti/pt-br"
    },
    {
      titulo: "Monitoramento ambiental",
      categoria: "Positivo",
      descricao: "Satélites e computadores ajudam a monitorar florestas, identificar queimadas e acompanhar mudanças climáticas.",
      imagem: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=700",
      link: "https://www.nasa.gov/"
    },
    {
      titulo: "Energia renovável",
      categoria: "Positivo",
      descricao: "A tecnologia ajuda a controlar sistemas de energia solar e eólica, contribuindo para uma produção de energia mais limpa.",
      imagem: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700",
      link: "https://www.iea.org/"
    }
  ];
  
  const conteudo = document.getElementById("conteudo");
  const busca = document.getElementById("busca");
  const mensagem = document.getElementById("mensagem");
  
  let filtroAtual = "Todos";
  
  function mostrarPesquisas(lista) {
    conteudo.innerHTML = "";
  
    if (lista.length === 0) {
      mensagem.textContent = "Nenhum assunto encontrado.";
      return;
    }
  
    mensagem.textContent = "";
  
    lista.forEach(pesquisa => {
      const card = document.createElement("article");
      card.className = "card";
  
      const imagem = document.createElement("img");
      imagem.src = pesquisa.imagem;
      imagem.alt = pesquisa.titulo;
      imagem.loading = "lazy";
  
      imagem.onerror = function () {
        this.style.display = "none";
      };
  
      const info = document.createElement("div");
      info.className = "card-info";
  
      const titulo = document.createElement("h3");
      titulo.textContent = pesquisa.titulo;
  
      const categoria = document.createElement("small");
      categoria.textContent =
        pesquisa.categoria === "Negativo"
          ? "IMPACTO NEGATIVO"
          : "IMPACTO POSITIVO";
  
      const descricao = document.createElement("p");
      descricao.textContent = pesquisa.descricao;
  
      const link = document.createElement("a");
      link.href = pesquisa.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Saiba mais →";
  
      info.append(titulo, categoria, descricao, link);
      card.append(imagem, info);
  
      conteudo.appendChild(card);
    });
  }
  
  function filtrarPesquisas() {
    const texto = busca.value.toLowerCase();
  
    const resultado = pesquisas.filter(pesquisa => {
      const combinaTexto =
        pesquisa.titulo.toLowerCase().includes(texto) ||
        pesquisa.descricao.toLowerCase().includes(texto);
  
      const combinaFiltro =
        filtroAtual === "Todos" ||
        pesquisa.categoria === filtroAtual;
  
      return combinaTexto && combinaFiltro;
    });
  
    mostrarPesquisas(resultado);
  }
  
  // Pesquisa por texto
  busca.addEventListener("input", filtrarPesquisas);
  
  // Filtros positivos e negativos
  document.querySelectorAll(".filtro").forEach(botao => {
    botao.addEventListener("click", () => {
      document.querySelector(".filtro.ativo")?.classList.remove("ativo");
  
      botao.classList.add("ativo");
      filtroAtual = botao.dataset.filtro;
  
      filtrarPesquisas();
    });
  });
  
  // Menu para celular
  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("menu").classList.toggle("aberto");
  });
  
  // Fechar menu ao clicar em um link
  document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
      document.getElementById("menu").classList.remove("aberto");
    });
  });
  
  // Modo escuro
  document.getElementById("temaBtn").addEventListener("click", () => {
    document.body.classList.toggle("escuro");
  
    const escuro = document.body.classList.contains("escuro");
  
    document.getElementById("temaBtn").textContent =
      escuro ? "☀️" : "🌙";
  });
  
  // Mostrar pesquisas ao abrir o site
  mostrarPesquisas(pesquisas);