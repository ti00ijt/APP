(function () {
  const apps = (typeof APLICACOES !== "undefined" ? APLICACOES : [])
    .slice()
    .sort((a, b) => (b.novo === true) - (a.novo === true) || a.nome.localeCompare(b.nome, "pt-BR"));

  const cores = ["#1d4ed8", "#7c3aed", "#0891b2", "#16a34a", "#ea580c", "#db2777", "#4f46e5", "#0d9488"];
  const grade = document.getElementById("grade");
  const filtros = document.getElementById("filtros");
  const busca = document.getElementById("busca");
  const contador = document.getElementById("contador");
  const vazio = document.getElementById("vazio");

  let categoriaAtiva = "Todas";

  const normalizar = (t) => (t || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const iniciais = (nome) => nome.split(/\s+/).filter(p => p.length > 2 || /^[A-Z]/.test(p)).slice(0, 2).map(p => p[0]).join("").toUpperCase() || nome[0].toUpperCase();
  const corDe = (texto) => cores[[...texto].reduce((s, c) => s + c.charCodeAt(0), 0) % cores.length];
  const externo = (url) => /^https?:\/\//i.test(url);

  function el(tag, attrs = {}, ...filhos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k === "style") e.style.cssText = v; else e.setAttribute(k, v);
    }
    filhos.flat().forEach(f => f != null && e.append(f));
    return e;
  }

  function montarFiltros() {
    const categorias = ["Todas", ...new Set(apps.map(a => a.categoria || "Geral").sort((a, b) => a.localeCompare(b, "pt-BR")))];
    filtros.innerHTML = "";
    categorias.forEach(cat => {
      const b = el("button", { class: "filtro", type: "button", "aria-pressed": String(cat === categoriaAtiva) }, cat);
      b.addEventListener("click", () => { categoriaAtiva = cat; montarFiltros(); renderizar(); });
      filtros.append(b);
    });
  }

  function renderizar() {
    const termo = normalizar(busca.value.trim());
    const lista = apps.filter(a => {
      const cat = a.categoria || "Geral";
      if (categoriaAtiva !== "Todas" && cat !== categoriaAtiva) return false;
      if (!termo) return true;
      return normalizar([a.nome, a.descricao, cat, a.responsavel, ...(a.tags || [])].join(" ")).includes(termo);
    });

    grade.innerHTML = "";
    lista.forEach(a => {
      const attrs = { class: "card", href: a.url };
      if (externo(a.url)) { attrs.target = "_blank"; attrs.rel = "noopener"; }
      grade.append(
        el("a", attrs,
          a.novo ? el("span", { class: "selo-novo" }, "Novo") : null,
          el("div", { class: "icone", style: `background:${corDe(a.nome)}` }, iniciais(a.nome)),
          el("h2", {}, a.nome),
          el("p", {}, a.descricao || ""),
          el("div", { class: "meta" },
            el("span", { class: "categoria" }, a.categoria || "Geral"),
            el("span", { class: "abrir" }, externo(a.url) ? "Abrir ↗" : "Abrir →")
          )
        )
      );
    });

    vazio.hidden = lista.length > 0;
    contador.textContent = `${lista.length} ${lista.length === 1 ? "aplicação" : "aplicações"}`;
  }

  busca.addEventListener("input", renderizar);
  montarFiltros();
  renderizar();
})();
