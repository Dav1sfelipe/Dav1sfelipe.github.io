/* ==========================================================
   CONFIGURAÇÃO DO PORTFÓLIO
   Este é o único arquivo que você precisa editar no dia a dia.
   Campo vazio ("") = ainda não informado. O site avisa o
   visitante em vez de exibir um link quebrado.
   ========================================================== */

const CONFIG = {
  // Coloque o PDF em assets/documents/ e escreva: "assets/documents/curriculo.pdf"
  curriculo: "assets/documents/curriculo.pdf",

  contato: {
    github: "https://github.com/Dav1sfelipe?tab=repositories",
    linkedin: "https://www.linkedin.com/in/davi-felipe-7049bb326/",
    instagram: "https://www.instagram.com/davifelipe.dev/",
    email: "dvsfelip@gmail.com",
    whatsapp: "5511949415229", // só números, com país e DDD
  },

  formulario: {
    // Endereço que recebe a mensagem por POST em JSON (Formspree, backend próprio etc.).
    // Vazio: o formulário abre o WhatsApp ou o e-mail do visitante com a mensagem pronta.
    endpoint: "",
  },

  // Quantos projetos aparecem antes do botão "Ver todos os projetos"
  projetosIniciais: 3,
};

/* Para adicionar um projeto, copie um bloco { ... }, cole no fim da lista e edite.
   imagem: arquivo em assets/images/projects/ (ideal: 1200 x 750 px)
   tipo: o ramo do cliente, mostrado acima do nome
   imagemIlustrativa: true mostra o selo "Imagem ilustrativa"

   detalhes (opcional) aparece na janela "Ver detalhes". Campos vazios não aparecem:
   - resumo: o que é o projeto e para quem
   - desafio: o que o cliente precisava resolver
   - destaques: lista do que foi construído
   - resultado: o que mudou depois. Use só fatos que você possa confirmar
   - situacao: "Em desenvolvimento", por exemplo
   - telas: outras imagens; celular: true para capturas verticais */
const PROJETOS = [
  {
    nome: "Natyelle Nail Designer",
    tipo: "Estúdio de unhas",
    descricao: "Site e painel de agendamentos para estúdio de unhas.",
    imagem: "assets/images/projects/natyelle/inicio.webp",
    imagemIlustrativa: false,
    tecnologias: ["React", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    site: "",
    github: "",
    detalhes: {
      resumo: "Site público e painel administrativo para uma nail designer. As clientes veem os trabalhos e os valores e chamam no WhatsApp. A profissional organiza agenda, serviços e fotos em um painel próprio.",
      desafio: "",
      destaques: [
        "Portfólio com filtro por categoria. Cada foto abre o WhatsApp com uma mensagem que já cita a unha escolhida.",
        "Painel com resumo do dia, calendário, clientes, serviços e horários de funcionamento.",
        "Regra no banco de dados que impede dois atendimentos no mesmo horário.",
      ],
      resultado: "",
      situacao: "Em desenvolvimento. As telas do painel mostram dados de exemplo.",
      telas: [
        { imagem: "assets/images/projects/natyelle/portfolio.webp", titulo: "Portfólio de unhas" },
        { imagem: "assets/images/projects/natyelle/painel.webp", titulo: "Painel da profissional" },
        { imagem: "assets/images/projects/natyelle/calendario.webp", titulo: "Calendário de atendimentos" },
        { imagem: "assets/images/projects/natyelle/celular.webp", titulo: "Versão para celular", celular: true },
      ],
    },
  },
  {
    nome: "Manuela Queiroz Odontologia",
    tipo: "Clínica odontológica",
    descricao: "Landing page profissional para clínica odontológica.",
    imagem: "assets/images/projects/manuela/inicio.webp",
    imagemIlustrativa: false,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://dav1sfelipe.github.io/PAG-DENTISTA/",
    github: "https://github.com/Dav1sfelipe/PAG-DENTISTA",
    detalhes: {
      resumo: "Página única que apresenta a dentista, explica os tratamentos e leva o paciente ao agendamento pelo WhatsApp.",
      desafio: "",
      destaques: [
        "Sete procedimentos explicados em linguagem simples, cada um com uma pergunta pronta para o WhatsApp.",
        "Passo a passo da primeira consulta, para o paciente saber o que esperar.",
        "Textos, horários e contatos reunidos em um só lugar do código, fáceis de atualizar.",
      ],
      resultado: "",
      situacao: "",
      telas: [
        { imagem: "assets/images/projects/manuela/procedimentos.webp", titulo: "Procedimentos" },
        { imagem: "assets/images/projects/manuela/consulta.webp", titulo: "Primeira consulta e localização" },
        { imagem: "assets/images/projects/manuela/celular.webp", titulo: "Versão para celular", celular: true },
      ],
    },
  },
  {
    nome: "Sinos e Velas",
    tipo: "Marca de produtos artesanais",
    descricao: "Site de velas, sabonetes e perfumes artesanais.",
    imagem: "assets/images/projects/sinos/inicio.webp",
    imagemIlustrativa: false,
    tecnologias: ["HTML", "CSS", "JavaScript", "Node.js"],
    site: "https://dav1sfelipe.github.io/Sinos-e-Velas/",
    github: "https://github.com/Dav1sfelipe/Sinos-e-Velas",
    detalhes: {
      resumo: "Site com catálogo para uma marca de produtos artesanais. O visitante conhece a marca, navega pela coleção e faz o pedido pelo WhatsApp.",
      desafio: "",
      destaques: [
        "Abertura em vídeo e carrossel de velas que acompanha a rolagem da página.",
        "Catálogo de velas, sabonetes, perfumes e itens personalizados. Cada produto abre o WhatsApp já com o nome dele.",
        "Servidor em Node.js com SQLite preparado para a newsletter. Na versão publicada, o cadastro segue pelo WhatsApp.",
      ],
      resultado: "",
      situacao: "",
      telas: [
        { imagem: "assets/images/projects/sinos/carrossel.webp", titulo: "Carrossel da coleção" },
        { imagem: "assets/images/projects/sinos/catalogo.webp", titulo: "Catálogo de velas" },
        { imagem: "assets/images/projects/sinos/sobre.webp", titulo: "Sobre a marca" },
        { imagem: "assets/images/projects/sinos/celular.webp", titulo: "Versão para celular", celular: true },
      ],
    },
  },
];

// icone: arquivo em assets/icons/
/* Ao clicar em uma habilidade, o painel mostra o texto, os projetos e os cursos.
   tecnologia: nome usado em PROJETOS.tecnologias. Os projetos são encontrados por ele.
   todosProjetos: true lista todos os projetos (Git e GitHub)
   codigo: mostra um exemplo no notebook (html, css, js, react ou java)
   area: agrupa as tecnologias na lista
   cursos: opcional, para o que ainda não aparece em um projeto */
const HABILIDADES = [
  { nome: "HTML5", icone: "html5.svg", area: "Front-end", tecnologia: "HTML", codigo: "html",
    texto: "Estruturo páginas com marcação semântica, que funcionam bem em buscadores e leitores de tela. Este portfólio também é feito assim." },
  { nome: "CSS3", icone: "css3.svg", area: "Front-end", tecnologia: "CSS", codigo: "css",
    texto: "Crio layouts responsivos e animações sem depender de bibliotecas. O notebook em 3D desta seção é só CSS." },
  { nome: "JavaScript", icone: "javascript.svg", area: "Front-end", tecnologia: "JavaScript", codigo: "js",
    texto: "Uso para dar vida às páginas: catálogos, carrosséis, filtros e mensagens prontas para o WhatsApp. No servidor, trabalho com Node.js." },
  { nome: "React", icone: "react.svg", area: "Front-end", tecnologia: "React", codigo: "react",
    texto: "Construo interfaces maiores em componentes, com TypeScript, como sites com painel administrativo." },
  { nome: "Java", icone: "java.svg", area: "Back-end", tecnologia: "Java", codigo: "java",
    texto: "Desenvolvo a parte do servidor com Spring Boot: regras de negócio, login e acesso ao banco de dados." },
  { nome: "Git", icone: "git.svg", area: "Ferramentas", todosProjetos: true,
    texto: "Registro cada etapa do código, o que permite revisar mudanças e voltar atrás com segurança." },
  { nome: "GitHub", icone: "github.svg", area: "Ferramentas", todosProjetos: true,
    texto: "Guardo meus projetos e publico sites pelo GitHub Pages, incluindo este portfólio." },
  { nome: "PostgreSQL", icone: "postgresql.svg", area: "Back-end", tecnologia: "PostgreSQL",
    texto: "Modelo os dados e uso regras do próprio banco, como a que impede dois atendimentos no mesmo horário." },
  { nome: "Python", icone: "python.svg", area: "Estudando",
    texto: "Estudo Python com foco em estruturas de dados e orientação a objetos.",
    cursos: ["Desenvolvendo um Projeto Completo Python com Estruturas de Dados", "Desenvolvimento Orientado a Objetos com Python"] },
  { nome: "Power BI", icone: "powerbi.svg", area: "Estudando",
    texto: "Estudo a criação de painéis para transformar dados em informação fácil de ler.",
    cursos: ["Análise de Dados no Power BI"] },
];
