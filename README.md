# Aplicações Funcionais do TI

Portal onde a equipe de TI publica aplicações funcionais para uso de todos os funcionários. Site 100% estático, pronto para o **GitHub Pages** (sem servidor, sem banco de dados).

## Estrutura

```
├── index.html            Página principal (não precisa mexer)
├── apps.js               ⭐ LISTA DE APLICAÇÕES — é aqui que você edita
├── assets/
│   ├── style.css         Cores e visual
│   ├── main.js           Lógica de busca e filtros
│   └── favicon.svg
└── apps/                 Aplicações hospedadas no próprio site
    ├── atelie-de-posts/index.html
    └── editor-de-pdf/        (index.html + editor.js + editor.css + lib/)
```

## Como adicionar uma aplicação

Abra `apps.js`, copie um bloco e preencha:

```js
{
  nome: "Minha Aplicação",
  descricao: "Para que ela serve, em uma frase.",
  url: "https://link-da-aplicacao.com",   // ou "apps/minha-aplicacao/index.html"
  categoria: "RH",
  tags: ["palavra", "chave"],
  responsavel: "TI",
  novo: true
},
```

Salve, faça commit — em 1 a 2 minutos o site está atualizado.

**Aplicação que é um arquivo HTML seu?** Crie uma pasta em `apps/` (ex.: `apps/minha-aplicacao/`), coloque o `index.html` dentro e use `url: "apps/minha-aplicacao/index.html"`.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub (ex.: `aplicacoes-ti`).
2. Envie todos os arquivos desta pasta para a raiz do repositório (botão **Add file → Upload files** ou via `git push`).
3. No repositório: **Settings → Pages**.
4. Em *Build and deployment*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e clique **Save**.
5. Em alguns minutos o site estará em `https://SEU-USUARIO.github.io/aplicacoes-ti/`.

## Testar no computador

Basta abrir o `index.html` com dois cliques no navegador.

## Observação

Como o repositório é público, **não coloque senhas, dados pessoais ou links internos sensíveis** em `apps.js` nem nas aplicações.
