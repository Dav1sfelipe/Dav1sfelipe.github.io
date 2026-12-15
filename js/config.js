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
    linkedin: "", // endereço do perfil: "https://www.linkedin.com/in/seu-perfil"
    instagram: "https://www.instagram.com/d_felpzz/",
    email: "dvsfelip@gmail.com",
    whatsapp: "5511949415229", // só números, com país e DDD
  },

  formulario: {
    // Endereço que recebe a mensagem por POST em JSON (Formspree, backend próprio etc.).
    // Vazio: o formulário valida os campos e avisa que o envio não está ativo.
    endpoint: "",
  },

  // Quantos projetos aparecem antes do botão "Ver todos os projetos"
  projetosIniciais: 3,
};

/* Para adicionar um projeto, copie um bloco { ... }, cole no fim da lista e edite.
   imagem: arquivo em assets/images/projects/ (ideal: 1200 x 750 px)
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
const HABILIDADES = [
  { nome: "HTML5", icone: "html5.svg" },
  { nome: "CSS3", icone: "css3.svg" },
  { nome: "JavaScript", icone: "javascript.svg" },
  { nome: "React", icone: "react.svg" },
  { nome: "Java", icone: "java.svg" },
  { nome: "Git", icone: "git.svg" },
  { nome: "GitHub", icone: "github.svg" },
  { nome: "PostgreSQL", icone: "postgresql.svg" },
  { nome: "Python", icone: "python.svg" },
  { nome: "Power BI", icone: "powerbi.svg" },
];
