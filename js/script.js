/* Comportamento do site. Os dados ficam em config.js. */
(() => {
  "use strict";

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];
  const reduzMovimento = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Utilidades ---------- */

  // Usa append de texto: o conteúdo da configuração nunca é interpretado como HTML.
  function criar(tag, atributos = {}, ...filhos) {
    const el = document.createElement(tag);
    Object.entries(atributos).forEach(([nome, valor]) => el.setAttribute(nome, valor));
    el.append(...filhos);
    return el;
  }

  function icone(nome, cheio = false) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    svg.setAttribute("class", cheio ? "icone icone--cheio" : "icone");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", `#i-${nome}`);
    svg.append(use);
    return svg;
  }

  const linkExterno = (url) => ({ href: url, target: "_blank", rel: "noopener noreferrer" });

  let relogioAviso;
  function avisar(texto) {
    const aviso = $("#aviso");
    aviso.textContent = texto;
    aviso.classList.add("visivel");
    clearTimeout(relogioAviso);
    relogioAviso = setTimeout(() => aviso.classList.remove("visivel"), 4000);
  }

  /* ---------- Revelação ao rolar ---------- */

  function prepararRevelacao() {
    const observador = new IntersectionObserver((entradas) => {
      entradas.filter((e) => e.isIntersecting).forEach(({ target }) => {
        target.classList.add("revelado");
        observador.unobserve(target);
      });
    }, { threshold: 0.12 });

    $$("[data-revelar]").forEach((el) => {
      // Irmãos entram em cascata.
      const posicao = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--atraso", `${(posicao % 5) * 0.07}s`);
      observador.observe(el);
    });
  }

  /* ---------- Projetos ---------- */

  // Botões "Acessar site" e "GitHub", usados no cartão e na janela de detalhes.
  function linksProjeto({ nome, site, github }) {
    const links = criar("div", { class: "projeto__links" });
    links.append(site
      ? criar("a", { class: "botao botao--contorno", ...linkExterno(site), "aria-label": `Acessar site: ${nome} (abre em nova aba)` }, icone("externo"), "Acessar site")
      : criar("span", { class: "botao botao--espera" }, "Link do site em breve"));
    if (github) {
      links.append(criar("a", { class: "botao botao--contorno", ...linkExterno(github), "aria-label": `GitHub: ${nome} (abre em nova aba)` }, icone("github", true), "GitHub"));
    }
    return links;
  }

  const listaTecnologias = (tecnologias) =>
    criar("ul", { class: "projeto__techs", "aria-label": "Tecnologias" }, ...tecnologias.map((t) => criar("li", {}, t)));

  // Cada projeto é um pequeno caso: telas grandes, o que o site faz e os links.
  function cartaoProjeto(projeto) {
    const { resumo, destaques = [], situacao, telas = [] } = projeto.detalhes ?? {};
    const imagem = criar("button", { type: "button", class: "projeto__imagem", "aria-label": `Ver telas de ${projeto.nome}` },
      criar("img", { src: projeto.imagem, alt: "", width: 1200, height: 750, loading: "lazy" }),
      criar("span", { class: "projeto__ampliar" }, icone("ampliar"), "Ver telas"));
    if (projeto.imagemIlustrativa) imagem.append(criar("span", { class: "projeto__selo" }, "Imagem ilustrativa"));
    imagem.addEventListener("click", () => abrirDetalhes(projeto));

    const visual = criar("div", { class: "projeto__visual" }, imagem);
    const celular = telas.find((t) => t.celular);
    if (celular) visual.append(criar("div", { class: "celular projeto__celular", "aria-hidden": "true" }, criar("img", { src: celular.imagem, alt: "", width: 585, height: 1200, loading: "lazy" })));

    const texto = criar("div", { class: "projeto__texto" });
    if (projeto.tipo) texto.append(criar("p", { class: "etiqueta" }, projeto.tipo));
    texto.append(criar("h3", {}, projeto.nome), criar("p", {}, resumo || projeto.descricao));
    if (destaques.length) texto.append(criar("ul", { class: "detalhes__lista" }, ...destaques.map((d) => criar("li", {}, d))));
    if (situacao) texto.append(criar("p", { class: "projeto__situacao" }, situacao));
    texto.append(criar("p", { class: "projeto__feito" }, `Feito com ${projeto.tecnologias.join(", ")}.`));

    const botao = criar("button", { type: "button", class: "botao botao--cheio", "aria-label": `Ver telas de ${projeto.nome}` }, "Ver telas", icone("seta"));
    botao.addEventListener("click", () => abrirDetalhes(projeto));
    const links = linksProjeto(projeto);
    links.prepend(botao);
    texto.append(links);

    return criar("li", { class: "projeto" }, visual, texto);
  }

  /* ---------- Janela de detalhes ---------- */

  const janela = $("#detalhes");

  function montarGaleria(projeto) {
    const telas = [{ imagem: projeto.imagem, titulo: projeto.imagemIlustrativa ? "Imagem ilustrativa" : "Página inicial" }, ...(projeto.detalhes?.telas ?? [])];
    const imagem = $("#galeria-imagem");
    const miniaturas = telas.map(({ imagem: src, titulo, celular }) => criar("button", { type: "button", class: celular ? "celular" : "", "aria-label": titulo },
      criar("img", { src, alt: "" })));

    const mostrar = (indice) => {
      const { imagem: src, titulo, celular } = telas[indice];
      imagem.src = src;
      imagem.alt = `${titulo}: ${projeto.nome}`;
      imagem.classList.toggle("celular", Boolean(celular));
      $("#galeria-legenda").textContent = titulo;
      miniaturas.forEach((m, i) => m.setAttribute("aria-pressed", String(i === indice)));
    };
    miniaturas.forEach((m, i) => m.addEventListener("click", () => mostrar(i)));

    const grupo = $("#galeria-miniaturas");
    grupo.replaceChildren(...miniaturas);
    grupo.hidden = telas.length < 2;
    mostrar(0);
  }

  function montarTexto(projeto) {
    const { resumo, desafio, destaques = [], resultado, situacao } = projeto.detalhes ?? {};
    const bloco = (titulo, ...conteudo) => criar("section", {}, criar("h3", {}, titulo), ...conteudo);
    const partes = [criar("p", { class: "detalhes__resumo" }, resumo || projeto.descricao)];
    if (desafio) partes.push(bloco("O desafio", criar("p", {}, desafio)));
    if (destaques.length) partes.push(bloco("O que foi feito", criar("ul", { class: "detalhes__lista" }, ...destaques.map((d) => criar("li", {}, d)))));
    if (resultado) partes.push(bloco("Resultado", criar("p", {}, resultado)));
    if (situacao) partes.push(bloco("Situação", criar("p", {}, situacao)));
    partes.push(bloco("Tecnologias", listaTecnologias(projeto.tecnologias)), linksProjeto(projeto));
    $("#detalhes-texto").replaceChildren(...partes);
  }

  function abrirDetalhes(projeto) {
    $("#detalhes-titulo").textContent = projeto.nome;
    montarGaleria(projeto);
    montarTexto(projeto);
    janela.showModal();
    janela.scrollTop = 0;
  }

  function montarProjetos() {
    const lista = $("#lista-projetos");
    const botao = $("#ver-todos");
    const cartoes = PROJETOS.map(cartaoProjeto);
    const extras = cartoes.slice(CONFIG.projetosIniciais);
    lista.append(...cartoes);
    extras.forEach((c) => { c.hidden = true; });

    // O botão só aparece quando há projetos escondidos.
    botao.hidden = extras.length === 0;
    botao.addEventListener("click", () => {
      const abrir = botao.getAttribute("aria-expanded") !== "true";
      extras.forEach((c) => { c.hidden = !abrir; });
      botao.setAttribute("aria-expanded", String(abrir));
      $("span", botao).textContent = abrir ? "Ver menos projetos" : "Ver todos os projetos";
      if (!abrir) $("#projetos").scrollIntoView();
    });

    $(".detalhes__fechar").addEventListener("click", () => janela.close());
    janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });
  }

  /* ---------- Habilidades, contatos e currículo ---------- */

  // Tecnologias agrupadas por área. As que têm "codigo" mostram um exemplo no notebook.
  function montarHabilidades(mostrarCodigo) {
    const painel = $("#painel-habilidade");
    const botoes = HABILIDADES.map(({ nome, icone: arquivo }) =>
      criar("button", { type: "button", class: "chip", "aria-controls": "painel-habilidade" },
        criar("img", { src: `assets/icons/${arquivo}`, alt: "", width: 22, height: 22 }), criar("span", {}, nome)));

    const mostrar = (indice) => {
      botoes.forEach((b, i) => b.setAttribute("aria-pressed", String(i === indice)));
      painel.replaceChildren(conteudoHabilidade(HABILIDADES[indice]));
    };
    botoes.forEach((botao, i) => botao.addEventListener("click", () => {
      mostrar(i);
      mostrarCodigo(HABILIDADES[i].codigo);
    }));

    const areas = [...new Set(HABILIDADES.map((h) => h.area))];
    $("#lista-habilidades").append(...areas.map((area) => criar("div", { class: "grupo" },
      criar("h3", {}, area),
      criar("ul", {}, ...HABILIDADES.flatMap((h, i) => (h.area === area ? [criar("li", {}, botoes[i])] : []))))));
    mostrar(0);
  }

  function conteudoHabilidade({ nome, texto, tecnologia, todosProjetos, cursos = [] }) {
    const projetos = PROJETOS.filter((p) => todosProjetos || (tecnologia && p.tecnologias.includes(tecnologia)));
    const conteudo = criar("div", { class: "painel__conteudo" }, criar("h3", {}, nome), criar("p", {}, texto));

    if (projetos.length) {
      conteudo.append(criar("h4", {}, "Projetos em que usei"),
        criar("ul", { class: "painel__projetos" }, ...projetos.map((projeto) => {
          const botao = criar("button", { type: "button", "aria-label": `Ver detalhes de ${projeto.nome}` },
            criar("img", { src: projeto.imagem, alt: "", width: 64, height: 40 }), criar("span", {}, projeto.nome), icone("seta"));
          botao.addEventListener("click", () => abrirDetalhes(projeto));
          return criar("li", {}, botao);
        })));
    }
    if (cursos.length) {
      conteudo.append(criar("h4", {}, cursos.length > 1 ? "Cursos" : "Curso"),
        criar("ul", { class: "detalhes__lista" }, ...cursos.map((c) => criar("li", {}, c))));
    }
    return conteudo;
  }

  function montarRedes() {
    const { github, linkedin, instagram, email, whatsapp } = CONFIG.contato;
    const redes = [
      { nome: "GitHub", simbolo: "github", cheio: true, atributos: github && linkExterno(github) },
      { nome: "LinkedIn", simbolo: "linkedin", cheio: true, atributos: linkedin && linkExterno(linkedin) },
      { nome: "Instagram", simbolo: "instagram", cheio: true, atributos: instagram && linkExterno(instagram) },
      { nome: "E-mail", simbolo: "email", cheio: false, atributos: email && { href: `mailto:${email}` } },
      { nome: "WhatsApp", simbolo: "whatsapp", cheio: true, atributos: whatsapp && linkExterno(`https://wa.me/${whatsapp.replace(/\D/g, "")}`) },
    ];
    if (whatsapp) Object.assign($("#hero-whatsapp"), linkExterno(`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Olá, Davi! Vi seu portfólio e quero conversar sobre um site.")}`));
    $("#redes").append(...redes.map(({ nome, simbolo, cheio, atributos }) => {
      if (atributos) return criar("li", {}, criar("a", { class: "rede", ...atributos }, icone(simbolo, cheio), nome));
      const rotulo = `${nome} (em breve)`;
      const botao = criar("button", { type: "button", class: "rede", "aria-label": rotulo }, icone(simbolo, cheio), nome);
      botao.addEventListener("click", () => avisar(`${nome}: contato disponível em breve.`));
      return criar("li", {}, botao);
    }));
  }

  function prepararCurriculo() {
    const link = $("#curriculo");
    if (CONFIG.curriculo) {
      link.href = CONFIG.curriculo;
      link.setAttribute("download", "Curriculo-Davi-Souza.pdf");
      ["role", "aria-disabled", "tabindex"].forEach((a) => link.removeAttribute(a));
      return;
    }
    const informar = () => avisar("O currículo em PDF estará disponível em breve.");
    link.addEventListener("click", informar);
    link.addEventListener("keydown", (e) => { if (e.key === "Enter") informar(); });
  }

  /* ---------- Menu e seção ativa ---------- */

  function prepararMenu() {
    const topo = $("#topo");
    const menu = $("#menu");
    const botao = $(".menu-botao");
    const links = $$("a", menu);
    const secoes = links.map((a) => $(a.getAttribute("href")));

    const aberto = () => botao.getAttribute("aria-expanded") === "true";
    const alternar = (abrir) => {
      menu.classList.toggle("aberto", abrir);
      botao.setAttribute("aria-expanded", String(abrir));
      botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    };
    botao.addEventListener("click", () => alternar(!aberto()));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) alternar(false); });
    document.addEventListener("click", (e) => { if (aberto() && !topo.contains(e.target)) alternar(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && aberto()) { alternar(false); botao.focus(); } });

    let agendado = false;
    const atualizar = () => {
      agendado = false;
      topo.classList.toggle("rolou", scrollY > 10);
      const noFim = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let atual = noFim ? secoes.length - 1 : -1; // no topo, nenhum item fica marcado
      if (!noFim) secoes.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.38) atual = i; });
      links.forEach((a, i) => {
        a.classList.toggle("ativo", i === atual);
        if (i === atual) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const agendar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(atualizar);
    };
    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar);
    atualizar();
  }

  /* ---------- Formulário ---------- */

  function prepararFormulario() {
    const form = $("#formulario");
    const status = $("#status");
    const enviar = $("button[type=submit]", form);
    const { email, whatsapp } = CONFIG.contato;
    const semServidor = !CONFIG.formulario.endpoint;
    const regras = {
      nome: (v) => (v.length < 2 ? "Informe seu nome." : ""),
      email: (v) => {
        if (!v) return "Informe seu e-mail.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Confira o e-mail. Exemplo: nome@provedor.com";
      },
      mensagem: (v) => (v.length < 10 ? "Escreva uma mensagem com pelo menos 10 caracteres." : ""),
    };
    const campos = Object.keys(regras);

    const validar = (nome) => {
      const campo = form.elements[nome];
      const erro = regras[nome](campo.value.trim());
      $(`#erro-${nome}`).textContent = erro;
      campo.setAttribute("aria-invalid", String(Boolean(erro)));
      return !erro;
    };
    campos.forEach((nome) => {
      const campo = form.elements[nome];
      campo.addEventListener("blur", () => { if (campo.value) validar(nome); });
      campo.addEventListener("input", () => { if (campo.getAttribute("aria-invalid") === "true") validar(nome); });
    });

    // Sem servidor de envio, a mensagem segue pelo WhatsApp ou e-mail do visitante.
    const canais = {
      whatsapp: {
        nome: "WhatsApp",
        endereco: ({ nome, email: remetente, mensagem }) =>
          `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Olá, Davi! Meu nome é ${nome}.\n\n${mensagem}\n\nMeu e-mail: ${remetente}`)}`,
      },
      email: {
        nome: "aplicativo de e-mail",
        endereco: ({ nome, email: remetente, mensagem }) =>
          `mailto:${email}?subject=${encodeURIComponent(`Contato pelo portfólio: ${nome}`)}&body=${encodeURIComponent(`${mensagem}\n\n${nome}\n${remetente}`)}`,
      },
    };
    if (semServidor) {
      enviar.value = whatsapp ? "whatsapp" : "email";
      enviar.replaceChildren(icone(enviar.value, Boolean(whatsapp)), criar("span", {}, whatsapp ? "Enviar pelo WhatsApp" : "Enviar por e-mail"));
      if (whatsapp && email) {
        enviar.after(criar("button", { type: "submit", value: "email", class: "botao botao--contorno" }, icone("email"), criar("span", {}, "Enviar por e-mail")));
      }
    }

    function abrirCanal(canal, dados) {
      const { nome, endereco } = canais[canal];
      const url = endereco(dados);
      if (canal === "email") location.href = url;
      else window.open(url, "_blank", "noopener");
      status.replaceChildren(`Sua mensagem está pronta no ${nome}. Confirme o envio por lá. `,
        criar("a", canal === "email" ? { href: url } : linkExterno(url), "Não abriu? Clique aqui."));
    }

    form.addEventListener("submit", async (evento) => {
      evento.preventDefault();
      status.textContent = "";
      const invalidos = campos.filter((nome) => !validar(nome));
      if (invalidos.length) {
        form.elements[invalidos[0]].focus();
        return;
      }

      const dados = Object.fromEntries(campos.map((nome) => [nome, form.elements[nome].value.trim()]));
      if (semServidor) {
        abrirCanal(evento.submitter?.value || enviar.value, dados);
        return;
      }

      const rotulo = $("span", enviar);
      enviar.disabled = true;
      rotulo.textContent = "Enviando...";
      try {
        const resposta = await fetch(CONFIG.formulario.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(dados),
        });
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
        form.reset();
        status.textContent = "Mensagem enviada. Obrigado pelo contato!";
      } catch (erro) {
        console.error("Falha no envio do formulário:", erro);
        status.textContent = "Não foi possível enviar a mensagem. Verifique sua conexão e tente de novo.";
      } finally {
        enviar.disabled = false;
        rotulo.textContent = "Enviar Mensagem";
      }
    });
  }

  /* ---------- Decoração ---------- */

  // Exemplos da tela do notebook. "k:", "v:", "f:", "s:" e "c:" definem a cor do trecho.
  const EXEMPLOS = {
    html: { arquivo: "index.html", linhas: [
      ["c:<!-- página inicial -->"],
      ["k:<main>"],
      ["  ", "k:<h1>", "Davi Souza", "k:</h1>"],
      ["  ", "k:<p>", "Desenvolvedor Web", "k:</p>"],
      ["  ", "k:<a ", "v:href", "=", "s:\"#projetos\"", "k:>"],
      ["    Ver projetos"],
      ["  ", "k:</a>"],
      ["k:</main>"],
    ] },
    css: { arquivo: "style.css", linhas: [
      ["c:/* botão do WhatsApp */"],
      ["f:.botao", " {"],
      ["  ", "v:background", ": ", "s:#5B23DD", ";"],
      ["  ", "v:border-radius", ": 12px;"],
      ["  ", "v:transition", ": ", "k:transform", " .2s;"],
      ["}"],
      [""],
      ["f:.botao", "k::hover", " {"],
      ["  ", "v:transform", ": ", "k:translateY", "(-2px);"],
      ["}"],
    ] },
    js: { arquivo: "catalogo.js", linhas: [
      ["c:// pedido pelo WhatsApp"],
      ["k:function ", "f:pedir", "(", "v:produto", ") {"],
      ["  ", "k:const ", "v:texto", " ="],
      ["    ", "s:`Quero: ${produto.nome}`", ";"],
      ["  ", "f:abrirWhatsApp", "(texto);"],
      ["}"],
      [""],
      ["produtos.", "f:forEach", "(mostrar);"],
    ] },
    react: { arquivo: "Projeto.jsx", linhas: [
      ["c:// um cartão de projeto"],
      ["k:function ", "f:Projeto", "({ ", "v:nome", ", ", "v:foto", " }) {"],
      ["  ", "k:return", " ("],
      ["    ", "k:<article>"],
      ["      ", "k:<img ", "v:src", "={foto} ", "k:/>"],
      ["      ", "k:<h3>", "{nome}", "k:</h3>"],
      ["    ", "k:</article>"],
      ["  );"],
      ["}"],
    ] },
    java: { arquivo: "Agenda.java", linhas: [
      ["c:// sem horário duplicado"],
      ["v:@PostMapping", "(", "s:\"/agenda\"", ")"],
      ["k:Agendamento ", "f:criar", "(Pedido ", "v:pedido", ") {"],
      ["  ", "k:if", " (agenda.", "f:ocupada", "(pedido))"],
      ["    ", "k:throw new ", "f:HorarioOcupado", "();"],
      ["  ", "k:return", " agenda.", "f:salvar", "(pedido);"],
      ["}"],
    ] },
  };

  function prepararNotebook() {
    const teclas = Array.from({ length: 56 }, () => criar("i"));
    ["larga", "", "larga", "espaco", "larga", "", "larga"].forEach((classe) => teclas.push(criar("i", { class: classe })));
    $("#teclado").append(...teclas);
    $$(".linha").forEach((linha, i) => linha.style.setProperty("--n", i));

    const empurrar = moverNotebook();
    return prepararExemplos(teclas, empurrar);
  }

  /* Movimento: uma mola leva a posição atual até o alvo. Só "transform" muda, um
     quadro por vez, e o laço para quando tudo assenta ou a seção sai da tela. */
  function moverNotebook() {
    const area = $(".habilidades__visual");
    const cena = $("#cena");
    const note = $("#note");
    const reflexo = $(".editor__reflexo");
    const limitar = (v, max) => Math.max(-max, Math.min(max, v));
    const eixo = () => ({ atual: 0, alvo: 0, vel: 0 });
    const x = eixo();
    const y = eixo();
    let ponteiro = { x: 0, y: 0 };
    let arraste = null;
    let quadro = 0;
    let anterior = 0;
    let visivel = true;

    const passo = (e, dt) => {
      e.vel += ((e.alvo - e.atual) * 95 - e.vel * 13) * dt;
      e.atual += e.vel * dt;
    };
    const desenhar = () => {
      note.style.transform = `rotateX(${(-24 + y.atual).toFixed(3)}deg) rotateY(${(-30 + x.atual).toFixed(3)}deg)`;
      reflexo.style.transform = `translate3d(${(x.atual * 1.6).toFixed(2)}%, 0, 0)`;
    };
    const animar = (agora) => {
      let dt = Math.min((agora - anterior) / 1000, 0.05);
      anterior = agora;
      for (; dt > 0; dt -= 0.008) { const p = Math.min(dt, 0.008); passo(x, p); passo(y, p); }
      desenhar();
      const parado = [x, y].every((e) => Math.abs(e.vel) < 0.02 && Math.abs(e.alvo - e.atual) < 0.01);
      quadro = parado || !visivel ? 0 : requestAnimationFrame(animar);
    };
    const acordar = () => {
      if (quadro || !visivel || reduzMovimento.matches) return;
      anterior = performance.now();
      quadro = requestAnimationFrame(animar);
    };
    const mirar = () => {
      x.alvo = limitar(ponteiro.x * 26 + (arraste ? arraste.dx * 0.22 : 0), 46);
      y.alvo = limitar(ponteiro.y * -15 + (arraste ? arraste.dy * -0.14 : 0), 17);
      acordar();
    };

    area.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse" && !arraste) {
        ponteiro = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 };
        mirar();
      }
    }, { passive: true });
    area.addEventListener("pointerleave", () => { if (!arraste) { ponteiro = { x: 0, y: 0 }; mirar(); } });

    // Arrastar gira o notebook. No toque, "touch-action: pan-y" mantém a rolagem vertical.
    cena.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button") || reduzMovimento.matches) return;
      arraste = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      cena.setPointerCapture(e.pointerId);
      cena.classList.add("arrastando");
    });
    cena.addEventListener("pointermove", (e) => {
      if (!arraste) return;
      arraste.dx = e.clientX - arraste.x;
      arraste.dy = e.clientY - arraste.y;
      mirar();
    });
    const soltar = (e) => {
      if (!arraste) return;
      arraste = null;
      cena.classList.remove("arrastando");
      ponteiro = e.pointerType === "mouse" ? { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 } : { x: 0, y: 0 };
      mirar();
    };
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((tipo) => cena.addEventListener(tipo, soltar));

    new IntersectionObserver(([{ isIntersecting }]) => {
      visivel = isIntersecting;
      area.classList.toggle("pausado", !visivel);
      acordar();
    }).observe(area);

    return (forcaX, forcaY) => { x.vel += forcaX; y.vel += forcaY; acordar(); };
  }

  function prepararExemplos(teclas, empurrar) {
    const codigo = $(".editor__codigo");
    const inicial = [...codigo.childNodes];
    const [aba, outraAba] = $$(".editor__barra b");
    let quadro = 0;

    function digitar(linhas) {
      const trechos = [];
      const cursor = criar("span", { class: "cursor" });
      codigo.replaceChildren(...linhas.map((linha) => criar("span", { class: "linha linha--pronta" }, ...linha.map((parte) => {
        const [, cor, texto] = parte.match(/^(?:([ckvfs]):)?([\s\S]*)$/);
        const trecho = criar("span", cor ? { class: `cod-${cor}` } : {});
        trechos.push({ trecho, texto });
        return trecho;
      }))));

      if (reduzMovimento.matches) {
        trechos.forEach(({ trecho, texto }) => { trecho.textContent = texto; });
        trechos.at(-1).trecho.after(cursor);
        return;
      }
      const inicio = performance.now();
      let atual = 0;
      let antes = 0; // caracteres dos trechos já completos
      let tecla;
      let ultimaTecla = 0;
      const escrever = (agora) => {
        const total = Math.floor((agora - inicio) * 0.16);
        while (atual < trechos.length && total >= antes + trechos[atual].texto.length) {
          trechos[atual].trecho.textContent = trechos[atual].texto;
          antes += trechos[atual].texto.length;
          atual += 1;
        }
        const fim = atual >= trechos.length;
        if (!fim) trechos[atual].trecho.textContent = trechos[atual].texto.slice(0, total - antes);
        (fim ? trechos.at(-1) : trechos[atual]).trecho.after(cursor);
        if (fim || agora - ultimaTecla > 70) {
          tecla?.classList.remove("acesa");
          ultimaTecla = agora;
          tecla = fim ? null : teclas[Math.floor(Math.random() * teclas.length)];
          tecla?.classList.add("acesa");
        }
        if (!fim) quadro = requestAnimationFrame(escrever);
      };
      quadro = requestAnimationFrame(escrever);
    }

    let atual = null;
    // Mostra o exemplo da tecnologia escolhida; sem exemplo, volta ao código inicial.
    return (chave) => {
      const exemplo = EXEMPLOS[chave];
      if ((exemplo ?? null) === atual) return;
      atual = exemplo ?? null;
      cancelAnimationFrame(quadro);
      teclas.forEach((t) => t.classList.remove("acesa"));
      aba.textContent = exemplo?.arquivo ?? "portfolio.js";
      outraAba.textContent = exemplo ? "portfolio.js" : "style.css";
      if (exemplo) digitar(exemplo.linhas);
      else codigo.replaceChildren(...inicial);
      empurrar(-70, 30); // um leve impulso, vindo da lista à esquerda
    };
  }

  /* ---------- Vitrine de celulares ---------- */

  function prepararVitrine() {
    const area = $("#vitrine");
    const celulares = $$(".celular", area);
    const nome = $("#vitrine-nome");
    let atual = 1; // começa com o do meio na frente
    let relogio = 0;
    let inicio = null;
    let arrastou = false;

    const mostrar = (indice) => {
      atual = (indice + celulares.length) % celulares.length;
      celulares.forEach((cel, i) => {
        const pos = (i - atual + celulares.length) % celulares.length;
        cel.className = `celular ${["pos-centro", "pos-dir", "pos-esq"][pos]}`;
        cel.setAttribute("aria-current", String(pos === 0));
      });
      nome.textContent = celulares[atual].dataset.nome;
    };
    // Qualquer toque do visitante para a troca automática.
    const parar = () => clearInterval(relogio);
    const passar = (direcao) => { parar(); mostrar(atual + direcao); };

    $("#vitrine-anterior").addEventListener("click", () => passar(-1));
    $("#vitrine-proximo").addEventListener("click", () => passar(1));
    // Tocar num celular de lado traz ele para a frente; o da frente leva aos projetos.
    celulares.forEach((cel, i) => cel.addEventListener("click", () => {
      if (arrastou) return;
      if (i !== atual) { parar(); mostrar(i); }
      else $("#projetos").scrollIntoView();
    }));

    // Arrastar para o lado troca de site. No toque, "touch-action: pan-y" mantém a rolagem.
    area.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      inicio = e.clientX;
      arrastou = false;
      area.classList.add("arrastando");
    });
    area.addEventListener("pointermove", (e) => {
      if (inicio === null || arrastou) return;
      const dx = e.clientX - inicio;
      if (Math.abs(dx) > 40) { arrastou = true; passar(dx < 0 ? 1 : -1); }
    });
    const soltar = () => {
      inicio = null;
      area.classList.remove("arrastando");
      setTimeout(() => { arrastou = false; }, 0);
    };
    ["pointerup", "pointercancel", "pointerleave"].forEach((tipo) => area.addEventListener(tipo, soltar));

    mostrar(atual);
    if (!reduzMovimento.matches) relogio = setInterval(() => mostrar(atual + 1), 4500);
  }

  /* ---------- Projetos entrando pelas laterais ----------
     Conforme a página rola, a tela vem de um lado e o texto do outro, até se
     encontrarem no centro. --p vai de 0 (fora) a 1 (no lugar); o CSS faz o resto. */

  function animarProjetos() {
    // Tela e texto contam cada um a sua posição: no celular, um fica abaixo do outro.
    const projetos = $$(".projeto__visual, .projeto__texto");
    if (reduzMovimento.matches || !projetos.length) return;
    document.documentElement.classList.add("rolagem-projetos");
    let agendado = false;
    const atualizar = () => {
      agendado = false;
      projetos.forEach((projeto) => {
        if (projeto.closest("[hidden]")) return;
        // Lado a lado, os dois andam juntos; empilhados (até 1000px), cada um no seu tempo.
        const { top } = (innerWidth > 1000 ? projeto.parentElement : projeto).getBoundingClientRect();
        // Começa quando o topo entra pela base da tela e termina perto do meio dela.
        const p = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight * 0.65)));
        const suave = 1 - (1 - p) ** 3;
        projeto.style.setProperty("--p", suave.toFixed(3));
      });
    };
    const agendar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(atualizar);
    };
    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar);
    $("#ver-todos").addEventListener("click", agendar);
    atualizar();
  }

  /* ---------- Início ---------- */

  const mostrarCodigo = prepararNotebook();
  montarProjetos();
  prepararVitrine();
  animarProjetos();
  montarHabilidades(mostrarCodigo);
  montarRedes();
  prepararCurriculo();
  prepararMenu();
  prepararFormulario();
  prepararRevelacao();
  $("#ano").textContent = new Date().getFullYear();
})();
