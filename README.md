# Portfólio Davi Souza

Site de uma página em HTML5, CSS3 e JavaScript puro. Não tem dependências nem etapa de compilação: abra o `index.html` no navegador.

## Onde editar

Quase tudo fica em [`js/config.js`](js/config.js).

| O que mudar | Onde |
| --- | --- |
| Currículo | Substitua `assets/documents/curriculo.pdf` (mesmo nome) |
| Foto | Substitua `assets/images/perfil/davi-souza.webp` (retrato 4:5, ideal 640 x 800 px) |
| GitHub, LinkedIn, Instagram, e-mail e WhatsApp | `CONFIG.contato` |
| Envio do formulário | `CONFIG.formulario.endpoint` |
| Projetos | `PROJETOS` |
| Habilidades | `HABILIDADES` (ícones em `assets/icons/`). Cada uma tem `area`, `texto`, `tecnologia` (liga aos projetos) e `cursos` |
| Textos de Sobre Mim | Seção `#sobre` em `index.html` |
| Textos das seções | `index.html` |
| Cores | Variáveis no início de `css/style.css` |

Campos vazios não geram links quebrados: o site mostra "em breve" no lugar.

## Adicionar um projeto

1. Salve a captura do site em `assets/images/projects/` (ideal: 1200 x 750 px, em WebP).
2. Em `js/config.js`, copie um bloco da lista `PROJETOS` e edite:

```js
{
  nome: "Nome do projeto",
  descricao: "Uma frase sobre o projeto.",
  imagem: "assets/images/projects/arquivo.webp",
  imagemIlustrativa: false,
  tecnologias: ["HTML", "CSS"],
  site: "https://endereco-do-site.com",
  github: "", // vazio: o botão do GitHub não aparece
},
```

## Detalhes do projeto

O bloco opcional `detalhes` preenche a janela "Ver detalhes": `resumo`, `desafio`, `destaques`, `resultado`, `situacao` e `telas`. Campos vazios não aparecem.

Hoje `desafio` e `resultado` estão vazios nos três projetos. Preencha com o que o cliente pediu e com o que mudou, usando só fatos que você possa confirmar.

O botão "Ver todos os projetos" surge sozinho quando a lista passa de `CONFIG.projetosIniciais` (hoje, 3).

Para usar uma ilustração no lugar da captura real, marque `imagemIlustrativa: true`: o cartão ganha o selo "Imagem ilustrativa".

## Ativar o formulário

Enquanto `endpoint` estiver vazio, o formulário valida os campos e abre o WhatsApp ou o e-mail do visitante com a mensagem pronta. O visitante confirma o envio por lá.

Preencha `endpoint` com um endereço que aceite `POST` em JSON, como um formulário do Formspree ou um backend próprio. O site envia `{ nome, email, mensagem }` e considera qualquer resposta 2xx como sucesso.

## Publicar no GitHub Pages

O site está preparado para o endereço `https://dav1sfelipe.github.io/`. Para isso, o repositório no GitHub precisa se chamar exatamente `Dav1sfelipe.github.io`.

1. No GitHub, crie um repositório **público** chamado `Dav1sfelipe.github.io`, sem README, sem .gitignore e sem licença.
2. Nesta pasta, rode:

   ```
   git remote add origin https://github.com/Dav1sfelipe/Dav1sfelipe.github.io.git
   git push -u origin main
   ```

3. No repositório, abra **Settings > Pages** e confira se a origem é **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Em alguns minutos, o site estará em `https://dav1sfelipe.github.io/`.

Se usar outro nome de repositório ou um domínio próprio, troque o endereço em `index.html` (canonical, og:url e og:image), `robots.txt` e `sitemap.xml`.

Ao mudar algo em `css/` ou `js/`, troque também o número depois de `?v=` nas 3 linhas do topo de `index.html` (use a data, por exemplo). Assim o navegador dos visitantes baixa os arquivos novos.

Depois de publicar:
- Teste a prévia do link no [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/).
- Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie o `sitemap.xml`.

## Estrutura

```
index.html
robots.txt         permite a indexação e aponta o sitemap
sitemap.xml        endereço do site para buscadores
css/style.css
js/config.js       dados editáveis
js/script.js       comportamento
assets/fonts/      Inter e JetBrains Mono
assets/icons/      logotipos das tecnologias e favicon
assets/images/     hero/ e projects/
assets/documents/  currículo em PDF
```

## Créditos

Logotipos: [Devicon](https://devicon.dev) (MIT) e [Simple Icons](https://simpleicons.org) (CC0). Fontes: Inter e JetBrains Mono (SIL OFL 1.1). As marcas pertencem aos respectivos donos.
