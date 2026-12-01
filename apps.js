/*
 * ============================================================
 *  CATÁLOGO DE APLICAÇÕES
 *  Para adicionar uma aplicação, copie um bloco { ... } abaixo,
 *  cole no final da lista e preencha os campos.
 * ============================================================
 *
 *  nome        -> Nome que aparece no card (obrigatório)
 *  descricao   -> Frase curta explicando para que serve (obrigatório)
 *  url         -> Link da aplicação. Pode ser:
 *                   - um site externo:  "https://..."
 *                   - um app hospedado aqui: "apps/nome-da-pasta/index.html"
 *  categoria   -> Agrupa os cards no filtro (ex.: "RH", "Financeiro", "Suporte")
 *  tags        -> Palavras-chave para a busca (opcional)
 *  responsavel -> Quem mantém a aplicação (opcional)
 *  novo        -> true para mostrar o selo "Novo" (opcional)
 */

const APLICACOES = [
  {
    nome: "Ateliê de Posts",
    descricao: "Monte posts e carrosséis fofos para o Instagram da escola: escolha tema, montagem, fotos, textos e logo, e baixe as imagens prontas.",
    url: "apps/atelie-de-posts/index.html",
    categoria: "Comunicação",
    tags: ["instagram", "redes sociais", "post", "carrossel", "stories", "foto", "montagem", "escola"],
    responsavel: "TI",
    novo: true
  },
  {
    nome: "Editor de PDF",
    descricao: "Junte, divida, organize, gire, comprima, escreva, assine e numere PDFs. Converte também imagens para PDF e PDF para imagens.",
    url: "apps/editor-de-pdf/index.html",
    categoria: "Documentos",
    tags: ["pdf", "juntar", "unir", "dividir", "separar", "comprimir", "assinar", "girar", "converter", "imagem", "jpg", "marca d'água"],
    responsavel: "TI",
    novo: true
  }
];
